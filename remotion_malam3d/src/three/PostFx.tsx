// POST-PROCESSING tanpa vignette: SMAA (anti-alias) → DOF tipis (fokus ke subjek) → bloom tipis + BrightnessContrast + HueSaturation + tint → chromatic aberration singkat.
// Composer & efek dibuat SEKALI (tanpa recompile shader per frame); parameter di-set tiap render dari frame (deterministik).
// useFrame di sini HANYA menjalankan render composer (prioritas 1) saat ThreeCanvas memanggil advance() — tidak ada animasi berbasis clock.
import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {useFrame, useThree} from '@react-three/fiber';
import {BloomEffect, BlendFunction, KernelSize, BrightnessContrastEffect, ChromaticAberrationEffect, DepthOfFieldEffect, Effect, EffectComposer, EffectPass, HueSaturationEffect,
  RenderPass, SMAAEffect} from 'postprocessing';
import {Tone} from './Tone';

class TintEffect extends Effect {
  constructor() {
    super('Tint', `uniform vec3 tint; uniform float amount;
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec3 m = inputColor.rgb * tint * 1.6;
        outputColor = vec4(mix(inputColor.rgb, m, amount), inputColor.a);
      }`, {uniforms: new Map<string, THREE.Uniform>([['tint', new THREE.Uniform(new THREE.Color('#ffffff'))], ['amount', new THREE.Uniform(0)]])});
  }
}
// SANITASI HDR: piksel NaN/Inf dibuang sebelum bloom (pengaman). CATATAN: bloom mipmapBlur menghasilkan frame PUTIH total di renderer software
// (swangle) pada sebagian frame → pakai bloom Kawase (mipmapBlur false).
class SanitizeEffect extends Effect {
  constructor() {
    super('Sanitize', `bool badF(float x) { return (floatBitsToUint(x) & 0x7f800000u) == 0x7f800000u || x > 6.0e4 || x < -6.0e4; }
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec3 c = inputColor.rgb;
        bool bad = badF(c.r) || badF(c.g) || badF(c.b) || badF(inputColor.a);
        outputColor = bad ? vec4(0.0, 0.0, 0.0, 1.0) : vec4(clamp(c, 0.0, 24.0), clamp(inputColor.a, 0.0, 1.0));
      }`);
  }
}
// focus: titik subjek (world) + rentang tajam (world unit) + bokeh. Tanpa focus → DOF mati.
export type Focus = {p: [number, number, number]; range?: number; bokeh?: number};
export type FxState = {tone: Tone; ca?: number; flash?: number; focus?: Focus};
export const PostFx: React.FC<FxState> = ({tone, ca = 0, flash = 0, focus}) => {
  const {gl, scene, camera, size} = useThree();
  const fx = useMemo(() => {
    const composer = new EffectComposer(gl, {multisampling: 0, frameBufferType: THREE.HalfFloatType});
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new EffectPass(camera, new SanitizeEffect()));
    const smaa = new SMAAEffect();
    const bloom = new BloomEffect({mipmapBlur: false, kernelSize: KernelSize.LARGE, luminanceThreshold: 0.78, luminanceSmoothing: 0.2, intensity: 0.4, radius: 0.7});
    const bc = new BrightnessContrastEffect({brightness: 0, contrast: 0});
    const hs = new HueSaturationEffect({hue: 0, saturation: 0});
    const tint = new TintEffect();
    const cab = new ChromaticAberrationEffect({offset: new THREE.Vector2(0, 0), radialModulation: false, modulationOffset: 0});
    cab.blendMode.blendFunction = BlendFunction.NORMAL;
    const dof = new DepthOfFieldEffect(camera, {worldFocusDistance: 5, worldFocusRange: 2.5, bokehScale: 3, resolutionScale: 0.5});
    dof.target = new THREE.Vector3();
    const pSmaa = new EffectPass(camera, smaa);
    const pDof = new EffectPass(camera, dof);
    const pMain = new EffectPass(camera, bloom, bc, hs, tint);
    const pCa = new EffectPass(camera, cab);
    composer.addPass(pSmaa); composer.addPass(pDof); composer.addPass(pMain); composer.addPass(pCa);
    return {composer, bloom, bc, hs, tint, cab, pCa, pMain, dof, pDof};
  }, [gl, scene, camera]);
  useEffect(() => { fx.composer.setSize(size.width, size.height); }, [fx, size]);
  // parameter per frame
  fx.bloom.intensity = tone.bloom;
  fx.bc.brightness = tone.grade.bright + flash * 0.35;
  fx.bc.contrast = tone.grade.contrast;
  fx.hs.hue = tone.grade.hue;
  fx.hs.saturation = tone.grade.sat;
  (fx.tint.uniforms.get('tint')!.value as THREE.Color).set(tone.tint.color);
  fx.tint.uniforms.get('amount')!.value = tone.tint.amount;
  fx.cab.offset.set(ca * 0.012, ca * -0.006);
  fx.pDof.enabled = !!focus;
  if (focus) {
    fx.dof.target!.set(...focus.p);
    fx.dof.cocMaterial.worldFocusRange = focus.range ?? 2.4;
    fx.dof.bokehScale = focus.bokeh ?? 3;
  }
  const caOn = ca > 0.001;
  fx.pCa.enabled = caOn; fx.pCa.renderToScreen = caOn; fx.pMain.renderToScreen = !caOn;
  useFrame((_, dt) => fx.composer.render(dt), 1);
  return null;
};
