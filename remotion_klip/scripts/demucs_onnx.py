"""Demucs htdemucs (4 stem) inferensi lewat onnxruntime — port Python dari pipeline demucs-js.
Bobot: htdemucs.onnx (paket npm `demucs@1.0.0`, MIT/Meta). Server bobot asli diblokir di environment ini.
Pakai: python3 demucs_onnx.py <htdemucs.onnx> <in.wav 44.1k stereo> <out_vocals.wav> [out_inst.wav]"""
import sys, math, numpy as np, torch, soundfile as sf, onnxruntime as ort

SR, SEG = 44100, 7.8
HL, NFFT = 1024, 4096
TL = int(SEG * SR)  # training length 343980
WIN = torch.hann_window(NFFT)

def spec(x):  # x: (B,C,T) torch
    le = math.ceil(x.shape[-1] / HL); pad = HL // 2 * 3
    x = torch.nn.functional.pad(x, (pad, pad + le * HL - x.shape[-1]), mode='reflect')
    B, C, T = x.shape
    z = torch.stft(x.reshape(-1, T), NFFT, HL, window=WIN, normalized=True, center=True,
                   pad_mode='reflect', return_complex=True)
    z = z.reshape(B, C, z.shape[-2], z.shape[-1])[..., :-1, :]
    return z[..., 2:2 + le]

def ispec(z, length):
    z = torch.nn.functional.pad(z, (0, 0, 0, 1)); z = torch.nn.functional.pad(z, (2, 2))
    pad = HL // 2 * 3; le = HL * math.ceil(length / HL) + 2 * pad
    sh = z.shape
    x = torch.istft(z.reshape(-1, sh[-2], sh[-1]), NFFT, HL, window=WIN, normalized=True, length=le, center=True)
    x = x.reshape(*sh[:-2], le)
    return x[..., pad:pad + length]

def infer(sess, chunk):  # chunk: (1,2,L) with L<=TL (already the padded segment)
    L = chunk.shape[-1]
    x = torch.nn.functional.pad(chunk, (0, TL - L)) if L < TL else chunk
    z = spec(x)
    mag = torch.view_as_real(z).permute(0, 1, 4, 2, 3).reshape(1, -1, z.shape[-2], z.shape[-1])
    outX, outXt = sess.run(None, {sess.get_inputs()[0].name: x.numpy().astype(np.float32),
                                  sess.get_inputs()[1].name: mag.numpy().astype(np.float32)})
    m = torch.from_numpy(outX)  # (1,S,C*2,Fr,T)
    B, S, C2, Fr, T = m.shape
    m = m.view(B, S, C2 // 2, 2, Fr, T).permute(0, 1, 2, 4, 5, 3).contiguous()
    zc = torch.view_as_complex(m)
    xt = ispec(zc, TL) + torch.from_numpy(outXt)
    return xt[..., :L]

def separate(sess, mix, overlap=0.25):  # mix (1,2,N)
    N = mix.shape[-1]; seg = TL; stride = int((1 - overlap) * seg)
    w = np.concatenate([np.arange(1, seg // 2 + 2), seg - np.arange(seg // 2 + 1, seg)]).astype(np.float32)
    w = torch.from_numpy(w / w.max())
    out = torch.zeros(1, 4, 2, N); sw = torch.zeros(N)
    off = 0; total = math.ceil(N / stride); i = 0
    while off < N:
        length = min(seg, N - off)
        # TensorChunk.padded(seg): ambil konteks di sekitar chunk, center
        delta = seg - length; start = off - delta // 2; end = start + seg
        cs, ce = max(0, start), min(N, end)
        ch = torch.nn.functional.pad(mix[..., cs:ce], (cs - start, end - ce))
        o = infer(sess, ch)  # (1,4,2,seg)
        d = o.shape[-1] - length; o = o[..., d // 2: d // 2 + length]
        out[..., off:off + length] += w[:length] * o
        sw[off:off + length] += w[:length]
        off += stride; i += 1
        print(f'{i}/{total}', flush=True)
    return out / sw

if __name__ == '__main__':
    onnx, inp, outv = sys.argv[1:4]
    a, sr = sf.read(inp, dtype='float32', always_2d=True); assert sr == SR
    mix = torch.from_numpy(a.T.copy())[None]
    so = ort.SessionOptions(); so.intra_op_num_threads = 4
    sess = ort.InferenceSession(onnx, so)
    with torch.no_grad():
        res = separate(sess, mix)
    voc = res[0, 3].numpy().T
    sf.write(outv, voc, SR, subtype='FLOAT')
    if len(sys.argv) > 4:
        sf.write(sys.argv[4], (res[0, 0] + res[0, 1] + res[0, 2]).numpy().T, SR, subtype='FLOAT')
    print('done')
