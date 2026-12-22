import React, {useContext, useMemo} from 'react';
import {interpolate as fInterp} from 'flubber';
import {spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {C, clamp, lerp, rand} from '../theme';
import {OffsetContext} from '../SceneContext';
import {PhoneBody} from './Phone';
import {ChainBand} from './Chain';
import {nkBack, nkBody, nkFront, nkHead} from './NikahProps';
import {spFront, spHead, spMid, spUnder} from './SuamiProps';
import {tdBack, tdFront, tdHead, tdMid, tdOuterBack, tdOuterFront, tdUnder} from './TidurProps';
import {ppFront, ppHead, ppMid, ppOuterBack, ppOuterFront} from './PromoProps';
import {emBack, emFront, emHead, emMid, emOuterBack, emOuterFront} from './EmosiProps';
import {thFront, thHead, thOuterBack, thOuterFront} from './ThirtyProps';
import {ktFront, ktHead, ktOuterBack, ktOuterFront} from './KortisolProps';
import {csFront, csHead, csOuterBack, csOuterFront} from './CalonProps';
import {sbFront, sbHead, sbOuterBack, sbOuterFront} from './SeribuProps';
import {RJ_NAMES, RjPose, rjMove, rjPoses, rjX0} from './rigRemaja';
import {rjFront, rjHead, rjOuterBack, rjOuterFront} from './RemajaProps';
import {dpFront, dpHead, dpOuterBack, dpOuterFront} from './DopaminProps';

/* ---------------------------------------------------------------------------
 * Karakter: pria muda Asia Tenggara, gaya karikatur flat vector.
 * Rig: head (pivot leher) -> hair, brows L/R, eyes L/R (white, iris, eyelid),
 * nose, mouth; torso -> arms L/R (upper, lower, hand), legs L/R.
 * Koordinat lokal: (0,0) = tanah di antara kedua kaki, atas = -y.
 * Konvensi sudut lengan/kaki: 0 = lurus ke bawah, positif = menjauh dari badan.
 * "R" = tangan kanan karakter (sisi kiri layar), "L" = kiri karakter (kanan layar).
 * ------------------------------------------------------------------------- */

export type Expression =
  | 'neutral' | 'happy' | 'smirk' | 'sad' | 'guilty' | 'shocked' | 'worried'
  | 'angry' | 'thinking' | 'determined' | 'dazed' | 'crying'
  | 'bored' | 'curious' | 'hooked' | 'panicked' | 'hypnotized'
  | 'sweaty_stressed' | 'jittery' | 'lonely' | 'tempted' | 'proud' | 'laughing' | 'lethargic' | 'restless'
  | 'focused' | 'relieved' | 'sleepy' | 'confused_morning' | 'confident' | 'nervous' | 'flat'
  // video 3 fase
  | 'smug' | 'lazy' | 'empty' | 'obsessive' | 'irritated' | 'smirk_denial' | 'cold' | 'oblivious' | 'confused'
  // video umur25
  | 'excited' | 'explosive' | 'daydreaming' | 'ashamed' | 'lost' | 'tired' | 'unfocused' | 'empty_stare' | 'avoiding_eye_contact'
  // video otak bodoh
  | 'struggling' | 'blank' | 'hopeless'
  // thumbnail
  | 'bulging'
  // video 30 hari 16:9
  | 'sneaky' | 'anxious' | 'sweaty' | 'embarrassed' | 'peaceful'
  // video nikah dengan pecandu (BARU)
  | 'distant' | 'defensive' | 'denial' | 'overwhelmed'
  // video suami pengecut (BARU)
  | 'shifty' | 'fake_tired' | 'wide_eyed_obsessed' | 'numb'
  // video klip (BARU)
  | 'serious'
  // video sebelum tidur (BARU)
  | 'drowsy' | 'sated_blank' | 'frustrated' | 'stressed' | 'alert_wide_eyed' | 'exhausted' | 'zombie'
  // video promo Stop PMO (BARU)
  | 'refreshed' | 'hopeful'
  // video suami emosian (BARU)
  | 'fake_sweet' | 'accusing'
  // video 30 hari v3 (BARU)
  | 'sweaty_restless' | 'calm'
  // video kortisol & magnesium (BARU)
  | 'routine_blank' | 'tense' | 'disappointed'
  // video calon suami pecandu PMO (BARU)
  | 'polite_fake' | 'sulking' | 'absent' | 'sakau_shaking'
  // video seribu adegan (BARU)
  | 'stunned_alone' | 'horrified' | 'ashamed_worried' | 'frozen_blank' | 'yelling_furious'
  // video diguyur dopamin (BARU)
  | 'sneaky_peek' | 'guilty_grin' | 'drenched_bliss' | 'puzzled_what' | 'heavy_limp' | 'far_gaze' | 'slow_loading' | 'agree_soft'
  // sejak remaja (BARU)
  | 'torn_anxious' | 'mirror_puzzled' | 'bright_curious' | 'overpowered' | 'jaw_drop' | 'tasteless' | 'greedy_hooked' | 'small_letdown' | 'awe_glow'
  | 'wary_scan' | 'zapped' | 'vacant_stare' | 'annoyed_grit' | 'dizzy_heavy';

export type PoseName =
  | 'standing_relaxed' | 'arms_crossed' | 'holding_phone' | 'head_in_hands'
  | 'sitting_desk' | 'pointing_up' | 'shaking_head' | 'walking'
  | 'running' | 'hand_chin' | 'stop_hand' | 'reaching' | 'arms_up' | 'lying'
  | 'puppet' | 'puppet2' | 'reins'
  | 'shrug' | 'whistling_unaware' | 'tapping_phone' | 'pulled_by_collar' | 'running_treadmill'
  | 'sitting_floor_bored' | 'yawning' | 'hand_autopilot' | 'toss_windup' | 'tossing_phone' | 'fixing_collar'
  | 'counting' | 'overwhelmed' | 'slouch' | 'crouch_anticip' | 'stand_tall'
  | 'carrying_weight' | 'lying_on_bed_phone' | 'sitting_bed_bored' | 'grabbing_phone' | 'shaking_cold' | 'hero_pose_cape'
  | 'cape_falls' | 'slumped' | 'pacing' | 'pushing_phone_away' | 'blocking_hand' | 'reading_focused' | 'playing_guitar'
  | 'workout' | 'holding_scissors' | 'steering_wheel' | 'sleeping' | 'waking_up' | 'nervous_stand'
  // video promo
  | 'struggling_chains' | 'breaking_free' | 'thinking' | 'opening_chest' | 'lifting_lid' | 'pointing_side'
  // video 3 fase
  | 'groom_standing' | 'holding_phone_smug' | 'yawning_at_desk' | 'sitting_blank_on_prayer_mat' | 'climbing_stairs'
  | 'slamming_desk' | 'rolling_dice' | 'sunglasses_relax' | 'stiff_while_hugged' | 'comparing_phone' | 'looming' | 'sitting_relaxed_phone'
  | 'swiping_phone'
  // video umur25
  | 'blowing_candle' | 'holding_phone_hidden' | 'sitting_dinner_table' | 'slamming_table' | 'pointing_angry' | 'standing_tense'
  | 'walking_street' | 'sitting_bus_stop' | 'being_dragged' | 'sitting_meeting' | 'scratching_head' | 'looking_down'
  // video otak bodoh
  | 'chained_to_phone' | 'standing_still_lookup' | 'sitting_desk_study' | 'running_hamster_wheel' | 'puppet_pulled' | 'fist_clenched'
  | 'sitting_meeting_blank' | 'procrastinating_slumped' | 'walking_treadmill' | 'head_down'
  // thumbnail
  | 'holding_text_edges'
  // video 30 hari 16:9 (semua pose BARU)
  | 'sliding_into_mri' | 'locking_drawer' | 'glancing_at_camera' | 'tally_marks_on_wall' | 'walking_against_wind' | 'bouncing_ball_on_wall' | 'catching_sliding_phone' | 'closing_curtain' | 'hugging_self_scratching_arm' | 'pacing_shadow_double' | 'lifting_balloon_barbell' | 'adjusting_wall_thermostat' | 'slumped_on_bench_with_umbrella' | 'tapping_foot_restless' | 'tossing_phone_in_bin' | 'jogging_in' | 'holding_door_shut' | 'archery_draw' | 'flying_kite' | 'grabbing_relay_baton' | 'waking_up_stretching' | 'following_glowing_footsteps' | 'standing_tall_chest_out' | 'presenting_link_up'
  | 'idle_thumbs_in_pockets' | 'idle_hands_clasped_front' | 'listening_head_tilt'
  // video nikah dengan pecandu (semua BARU; lihat preview/used_assets.md)
  | 'shaking_hands_akad' | 'slipping_ring' | 'standing_in_fantasy_swirl' | 'holding_house_of_cards' | 'lounging_on_armrest_phone'
  | 'wearing_thick_gloves' | 'earphones_ignoring' | 'ticking_checklist_blindly' | 'comparing_two_lights' | 'back_turned_frosty'
  | 'throwing_pebbles' | 'sleeping_soundly_back_turned' | 'sticking_sticker_on_warning_light' | 'peering_through_binoculars'
  | 'chasing_fireflies' | 'pressing_elevator_button_up' | 'raising_huge_shield' | 'slamming_door_shut' | 'head_full_of_tangled_wires'
  | 'storm_cloud_head' | 'flaunting_ring_hand' | 'pockets_shoulders_up' | 'fists_up_shouting' | 'pouring_from_bottle'
  // video suami pengecut (BARU; props di SuamiProps.tsx)
  | 'hiding_behind_door' | 'peeling_off_badge' | 'locking_bathroom_door' | 'sitting_on_toilet_lid_with_phone' | 'lying_turned_away_fake_yawn'
  | 'pointing_at_work_bag' | 'sleeping_with_phone' | 'flushing_toilet' | 'sitting_at_doctor_desk' | 'lying_limp_on_bed' | 'gripping_phone_eyes_wide'
  | 'sitting_head_of_table_ignored' | 'frosty_at_dinner' | 'shouting_at_table' | 'lying_on_sofa_staring' | 'tossing_phone_in_trash' | 'hugging_wife_at_window'
  // video klip: pose PRESENTER setengah badan (tangan di zona dada-kepala; shrug & stop_hand versi lama diganti versi tinggi)
  | 'presenter_idle' | 'pointing_at_card' | 'finger_up_idea' | 'hands_on_cheeks_shocked' | 'facepalm' | 'hands_together_please' | 'magnifier_look'
  | 'arms_crossed_X' | 'hand_on_heart_sad' | 'thumbs_down' | 'shush_finger' | 'nodding_serious'
  // video klip: adegan reff full scene
  | 'slamming_desk_standing'
  // video sebelum tidur (semua BARU; props di TidurProps.tsx)
  | 'reaching_for_tissue_box' | 'phone_under_blanket' | 'slumped_on_bed_phone_on_chest' | 'eyelids_heavy' | 'melting_into_mattress'
  | 'sleep_toggle_tapping' | 'tossing_turning_in_bed' | 'counting_sheep_fail' | 'holding_clean_phone_showing_profile' | 'cupping_ear_listening'
  | 'rubbing_temples_stressed' | 'sitting_up_wide_awake' | 'checking_smartwatch' | 'tense_shoulders_rolling' | 'exhale_relief_lying'
  | 'nail_hammering' | 'sitting_on_balcony_chair_scrolling' | 'typing_search_fast' | 'red_eyes_staring' | 'dozing_off_in_chair'
  | 'zombie_at_desk_with_coffee'
  // video promo Stop PMO (semua BARU; props di PromoProps.tsx)
  | 'unplugging_charger' | 'locking_phone_box' | 'washing_face_looking_up' | 'throwing_curtains_open' | 'writing_in_notebook'
  | 'opening_laptop_reveal' | 'tapping_skip' | 'holding_phone_scrolling_product' | 'showing_phone_to_camera' | 'tapping_bio_link'
  // video suami emosian (semua BARU; props di EmosiProps.tsx)
  | 'throwing_remote_at_sofa' | 'slamming_car_door' | 'hunched_in_dark_corner_phone' | 'sitting_across_silent' | 'lost_with_gps_phone'
  | 'pointing_at_long_excuse_list' | 'standing_up_yelling' | 'throwing_plastic_chair_to_floor' | 'staring_blank_at_album' | 'pulling_hand_away_on_bed'
  | 'setting_ac_remote_cold' | 'pulling_blanket_over_head' | 'scrolling_back_turned_on_bed' | 'shouting_through_door_gap' | 'ripping_recovery_form'
  | 'pressing_start_recovery_on_laptop' | 'smiling_mask_hiding_phone_behind_back' | 'snapping_laptop_shut' | 'offering_flowers_hiding_phone'
  | 'tapping_own_temple_gaslight' | 'pushing_phone_to_wife_insisting' | 'frozen_caught_in_doorway' | 'pointing_back_accusing'
  | 'cold_stare_hands_in_pockets'
  // video 30 hari v3 (semua BARU; props di ThirtyProps.tsx)
  | 'staring_at_brain_jar' | 'tossing_tissue_box_in_bin' | 'tapping_uninstall' | 'writing_on_mini_whiteboard' | 'kicking_off_blanket_sweaty'
  | 'reading_body_checklist' | 'following_worn_footpath' | 'lying_watching_ceiling_fan' | 'sitting_alone_under_bulb' | 'crawling_to_charging_phone'
  | 'stuffing_phone_in_wardrobe' | 'leaning_on_shaking_wardrobe' | 'dribbling_basketball' | 'reading_tablet_highlighting' | 'jumping_dunk' | 'landing_casual'
  | 'slumped_on_laundry_chair' | 'staring_at_washer_window' | 'pacing_between_washers' | 'holding_glowing_card_spotlight' | 'replugging_patch_cables'
  | 'watering_plants' | 'flipping_phone_under_pot' | 'pressing_big_choice_button' | 'stacking_tall_block_tower' | 'stepping_out_of_cage'
  | 'commanding_dog_sit' | 'raising_flag' | 'walking_barefoot_sand' | 'passing_small_flag_running' | 'paddling_kayak' | 'stripping_bedsheet_calm'
  // video kortisol & magnesium (semua BARU; props di KortisolProps.tsx)
  | 'brushing_teeth_day_night_montage' | 'plugging_earphones_sneaky' | 'laptop_on_lap_dimming_screen' | 'clutching_neck_tense' | 'punching_arcade_bag'
  | 'playing_claw_machine' | 'holding_deflated_prize' | 'feeding_coins_repeatedly' | 'pulling_big_lever_down' | 'opening_pantry_glowing'
  | 'cracking_chocolate_bar' | 'washing_spinach' | 'eating_almonds_relaxed' | 'sitting_in_taxi_backseat_stressed' | 'checking_navigation_phone'
  | 'venting_steam_from_head' | 'squeezing_through_fence_gap' | 'sitting_park_bench_bouncing_leg' | 'biting_nails_checking_watch'
  | 'stopping_jog_reading_signboard' | 'running_into_sunrise_releasing_balloon'
  // video calon suami pecandu PMO (BARU)
  | 'handing_over_seserahan' | 'sitting_proper_at_lamaran' | 'phone_vibrating_in_pocket' | 'lying_in_bed_scrolling_one_hand'
  | 'turning_away_on_bed_sulking' | 'kicking_blanket_angry' | 'sneaking_to_bathroom_with_phone' | 'flinching_from_mirror'
  | 'denying_with_both_hands_up' | 'fist_on_dining_table' | 'glaring_at_wife_over_plate' | 'sitting_alone_in_bathroom_corner_phone'
  | 'nodding_without_listening' | 'wearing_headphones_at_patio' | 'typing_search_under_table' | 'shaking_restless_on_rattan_chair'
  | 'staring_blank_at_family_shelf' | 'laughing_on_bed_edge_with_wife' | 'pointing_phone_demanding_on_bed' | 'sitting_on_bed_watching_cold'
  | 'promising_with_raised_palm'
  // video seribu adegan (semua BARU; props di SeribuProps.tsx)
  | 'turning_head_following_passerby' | 'tapping_temple_imagining' | 'reaching_hand_into_empty_air' | 'standing_alone_at_bus_stop'
  | 'leaning_on_parked_car_hood' | 'looking_up_at_billboard' | 'counting_on_fingers' | 'walking_along_long_road'
  | 'comparing_two_scans_in_hands' | 'waving_off_hands_dismissive' | 'typing_angry_comment' | 'shrugging_whatever'
  | 'standing_at_gate_yelling' | 'kicking_away_small_bicycle' | 'pacing_outside_bathroom_window' | 'sitting_on_porch_laptop_frozen'
  | 'standing_hesitant_at_pharmacy_door' | 'holding_prescription_paper'
  // video diguyur dopamin (semua BARU; props di DopaminProps.tsx)
  | 'sipping_coffee_at_stall' | 'holding_phone_low_under_table' | 'grinning_guilty_pleasure' | 'nodding_slowly_hmm'
  | 'standing_under_dripping_bucket' | 'raising_hands_asking_what' | 'sitting_slumped_on_wooden_bench' | 'chin_on_fist_listening'
  | 'yawning_stretching_on_dock' | 'holding_head_heavy' | 'shrugging_asking_result' | 'staring_at_blank_map' | 'nodding_quick_ok'
  | 'turning_away_from_hurdle' | 'scratching_head_slow' | 'nodding_twice_agree' | 'scrolling_folders_under_streetlight'
  | 'gazing_far_empty_eyes' | 'sitting_on_swing_daydreaming'
  // video sejak remaja: 43 pose BARU (rigRemaja.ts, props RemajaProps.tsx)
  | RjPose;

type Limb = {a: number; b: number}; // a = sendi pangkal, b = sendi tengah (relatif)
type Pose = {
  pelvisY: number; lean: number; torsoSY: number; headTilt: number; headDY: number;
  pitch: number; turn: number; armR: Limb; armL: Limb; legR: Limb; legL: Limb;
  thighS: number; shinS: number; faceGlow: number; walk: number; run: number;
  shake: number; handFront: number; pointL: number; holdPhoneL: number;
  shoulder: number; whistle: number; tap: number; tremble: number; yawn: number; jitter: number;
  cape: number; capeFall: number; sleep: number; strum: number; curl: number; snip: number; struggle: number;
  dice: number; shades: number; behind: number; puff: number;
  back: number; footTap: number; scratch: number; bounce: number;
  // nikah: roll = rotasi seluruh badan (rebahan), liftY = turunkan badan, wobble = oleng, swing = noleh bolak-balik,
  // nod = angguk musik, gloves = sarung tangan karet, pump = jabat tangan, throwArm = siklus lempar, push = dorong pintu
  roll: number; liftY: number; wobble: number; swing: number; nod: number; gloves: number; pump: number; throwArm: number; push: number;
  // klip: palmL/palmR = telapak terbuka (jari mekar), thumbL = kepalan + jempol ke bawah, magnifier = kaca pembesar di tangan kiri, slam = siklus gebrak meja
  palmL: number; palmR: number; thumbL: number; magnifier: number; slam: number; fingerUpL: number;
  // sebelum tidur: doze = kepala jatuh pelan lalu tersentak bangun (kelopak ikut turun), toss = guling kiri-kanan (depan<->punggung),
  // rub = pijat pelipis memutar, rollSh = bahu berputar + pijat bahu, hammer = ayunan palu tangan kanan, bigBreath = napas lega besar,
  // melt = anggota badan melorot lemas, scroll = jempol kanan menggulir, typeFast = dua jempol mengetik cepat
  doze: number; toss: number; rub: number; rollSh: number; hammer: number; bigBreath: number; melt: number; scroll: number; typeFast: number;
  // promo Stop PMO: pointR = telunjuk kanan, tug = sentakan tangan kiri (cabut colokan), scribble = menulis, swipe = gulir telunjuk kanan, tapR = ketuk telunjuk kanan
  pointR: number; tug: number; scribble: number; swipe: number; tapR: number;
  // suami emosian: fling = aksi lempar/banting/robek digerakkan propK (posisi ancang-ancang WIND -> pose), drum = jari mengetuk meja,
  // yell = teriak (garis suara + kepala menyentak), hideL/hideR = lengan disembunyikan di balik badan, waveL = melambai manis
  fling: number; drum: number; yell: number; hideL: number; hideR: number; waveL: number;
  // 30 hari v3: dribble = pantul bola tangan kanan, hop = lompat (tinggi = sin(pi*propK)), paddle = dayung kiri-kanan, pull = tarik tali tangan bergantian,
  // kick = kaki menendang cepat, crawl = merangkak (tangan-kaki bergantian), watch = berkala angkat tangan kiri lihat jam tangan
  dribble: number; hop: number; paddle: number; pull: number; kick: number; crawl: number; watch: number;
  // kortisol: brush = sikat gigi cepat, glance = berkala melirik ke kanan (pintu), punch = siklus jab tangan kiri, coin = siklus masukin koin
  // (tangan kanan cangkir -> slot), chew = tangan kanan ke mulut + mengunyah, nibble = gigit kuku, legBounce = kaki kanan goyang cepat,
  // kdrive = lengan bergerak dari KT_START ke pose mengikuti propK (tuas, pintu lemari, cokelat), swish = kibas sayur, holdUpL = lengan kiri tetap terangkat saat lari
  brush: number; glance: number; punch: number; coin: number; chew: number; nibble: number; legBounce: number; kdrive: number; swish: number; holdUpL: number;
  // calon suami (BARU): bowBob = bungkuk sopan berulang, vib = tangan kanan kedut ke saku (HP getar), peekDown = berkala melirik ke saku,
  // thumbFlick = jempol kiri menggulir cepat, huff = bahu naik-turun mendengus, flail = kaki menendang ke atas bergantian + kepalan memukul kasur,
  // sneak = langkah jinjit lutut tinggi pelan + noleh ke belakang, recoil = tersentak mundur berulang, wavePalms = dua telapak goyang kiri-kanan,
  // pound = kepalan kanan angkat lalu gebrak sekali (propK 0..1, hentak di 0,5), glare = condong pelan ke depan, absentNod = angguk tak berirama,
  // groove = kepala goyang samping ikut musik, typeLow = dua jempol mengetik cepat di pangkuan, shiver = kaki goyang + badan gemetar (sakau),
  // sway = goyang pelan kosong, laugh = bahu terguncang tertawa, demand = telunjuk menusuk layar berulang, oath = tangan sumpah naik-turun kecil
  bowBob: number; vib: number; peekDown: number; thumbFlick: number; huff: number; flail: number; sneak: number; recoil: number; wavePalms: number;
  pound: number; glare: number; absentNod: number; groove: number; typeLow: number; shiver: number; sway: number; laugh: number; demand: number; oath: number;
  // seribu adegan (BARU): follow = kepala menyapu kiri->kanan mengikuti orang lewat (propK 0..1 atau siklus), templeTap = telunjuk mengetuk pelipis,
  // reachAir = lengan terulur pelan menggapai lalu jari menggenggam udara, lonely = berat badan pindah lambat + sesekali menengok jalan (kiri),
  // hoodTap = kaki menyilang mengetuk pelan + bahu bersandar, gazeUp = kepala mendongak bergoyang pelan + mulut sedikit terbuka,
  // countBob = tangan hitung naik-turun kecil tiap jari, pocketWalk = lengan diam di saku saat jalan, compare = kepala menoleh bergantian ke 2 tangan,
  // dismiss = dua telapak dikibas keluar cepat, angryType = jempol mengetik keras + hentakan, shrugPulse = bahu naik-turun cuek,
  // yellPulse = badan menyentak ke depan tiap teriak, kickK = tendangan kaki kiri (propK: ancang 0..0,45, tendang 0,45..0,6),
  // pace = mondar-mandir kiri-kanan (badan bergeser + berbalik), frozen = membeku (napas kecil, jari kedut jarang),
  // hesitate = tangan maju ke pintu lalu ditarik lagi + condong maju-mundur, paperShake = kertas gemetar halus di tangan
  follow: number; templeTap: number; reachAir: number; lonely: number; hoodTap: number; gazeUp: number; countBob: number; pocketWalk: number;
  compare: number; dismiss: number; angryType: number; shrugPulse: number; yellPulse: number; kickK: number; pace: number; frozen: number;
  hesitate: number; paperShake: number;
  // diguyur dopamin (BARU): sip = siklus angkat gelas ke mulut + kepala mendongak sedikit, sneakPeek = menunduk ke HP lalu berkala mendongak
  // cepat melirik kiri-kanan (takut ketahuan), handRub = dua telapak digosok cepat + jinjit kecil, slowNod = angguk pelan + jari mengusap dagu,
  // bliss = goyang mabuk kepayang pelan (badan + kepala berputar), askPump = dua tangan terangkat memompa "apa?" (propK >= 0,5: satu tangan),
  // slump = napas berat lemas + kepala terkulai pelan, chinNod = angguk kecil bertumpu kepalan, stretchYawn = peregangan ke atas + menguap,
  // heavyHead = kepala berat bergoyang lambat ditahan dua tangan, shrugAsk = bahu naik + telapak mendorong maju "hasilnya?",
  // mapTurn = peta diputar-putar bingung, okNod = 2 anggukan cepat + tanda OK, trudge = jalan malas menyeret + tangan mengibas ke belakang,
  // slowScratch = garuk kepala lambat, twiceNod = angguk 2x lalu jeda, swipeAir = telunjuk menyapu udara kiri-kanan (folder),
  // farGaze = menatap jauh membeku (lirikan mata dimatikan, goyang sangat pelan), swingSeat = ayunan pendulum (rotasi di puncak rantai)
  sip: number; sneakPeek: number; handRub: number; slowNod: number; bliss: number; askPump: number; slump: number; chinNod: number;
  stretchYawn: number; heavyHead: number; shrugAsk: number; mapTurn: number; okNod: number; trudge: number; slowScratch: number;
  twiceNod: number; swipeAir: number; farGaze: number; swingSeat: number;
};

const P0: Pose = {
  pelvisY: 228, lean: 0, torsoSY: 1, headTilt: 0, headDY: 0, pitch: 0, turn: 0,
  armR: {a: 9, b: -6}, armL: {a: 9, b: -6}, legR: {a: 4, b: -3}, legL: {a: 4, b: -3},
  thighS: 1, shinS: 1, faceGlow: 0, walk: 0, run: 0, shake: 0, handFront: 1,
  pointL: 0, holdPhoneL: 0, shoulder: 0, whistle: 0, tap: 0, tremble: 0, yawn: 0, jitter: 0,
  cape: 0, capeFall: 0, sleep: 0, strum: 0, curl: 0, snip: 0, struggle: 0, dice: 0, shades: 0, behind: 0, puff: 0,
  back: 0, footTap: 0, scratch: 0, bounce: 0,
  roll: 0, liftY: 0, wobble: 0, swing: 0, nod: 0, gloves: 0, pump: 0, throwArm: 0, push: 0,
  palmL: 0, palmR: 0, thumbL: 0, magnifier: 0, slam: 0, fingerUpL: 0,
  doze: 0, toss: 0, rub: 0, rollSh: 0, hammer: 0, bigBreath: 0, melt: 0, scroll: 0, typeFast: 0,
  pointR: 0, tug: 0, scribble: 0, swipe: 0, tapR: 0,
  fling: 0, drum: 0, yell: 0, hideL: 0, hideR: 0, waveL: 0,
  dribble: 0, hop: 0, paddle: 0, pull: 0, kick: 0, crawl: 0, watch: 0,
  brush: 0, glance: 0, punch: 0, coin: 0, chew: 0, nibble: 0, legBounce: 0, kdrive: 0, swish: 0, holdUpL: 0,
  bowBob: 0, vib: 0, peekDown: 0, thumbFlick: 0, huff: 0, flail: 0, sneak: 0, recoil: 0, wavePalms: 0,
  pound: 0, glare: 0, absentNod: 0, groove: 0, typeLow: 0, shiver: 0, sway: 0, laugh: 0, demand: 0, oath: 0,
  follow: 0, templeTap: 0, reachAir: 0, lonely: 0, hoodTap: 0, gazeUp: 0, countBob: 0, pocketWalk: 0,
  compare: 0, dismiss: 0, angryType: 0, shrugPulse: 0, yellPulse: 0, kickK: 0, pace: 0, frozen: 0, hesitate: 0, paperShake: 0,
  sip: 0, sneakPeek: 0, handRub: 0, slowNod: 0, bliss: 0, askPump: 0, slump: 0, chinNod: 0, stretchYawn: 0, heavyHead: 0, shrugAsk: 0,
  mapTurn: 0, okNod: 0, trudge: 0, slowScratch: 0, twiceNod: 0, swipeAir: 0, farGaze: 0, swingSeat: 0,
};

const mk = (o: Partial<Pose>): Pose => ({...P0, ...o});

export const POSES = {
  standing_relaxed: P0,
  arms_crossed: mk({armR: {a: 14, b: -118}, armL: {a: 14, b: -112}, headTilt: -3}),
  holding_phone: mk({
    armL: {a: 22, b: -128}, armR: {a: 8, b: -4}, headTilt: 6, headDY: 6, pitch: 0.35,
    faceGlow: 1, holdPhoneL: 1, lean: 2,
  }),
  head_in_hands: mk({
    pelvisY: 104, torsoSY: 0.84, lean: 0, headDY: 30, pitch: 0.9, headTilt: 0,
    armR: {a: 114, b: 114}, armL: {a: 114, b: 114},
    legR: {a: 102, b: -122}, legL: {a: 102, b: -122}, thighS: 0.5, shinS: 1.03,
  }),
  sitting_desk: mk({
    pelvisY: 150, legR: {a: 32, b: -40}, legL: {a: 32, b: -40}, thighS: 0.45, shinS: 1.0,
    armR: {a: 26, b: -70}, armL: {a: 26, b: -70}, pitch: 0.2, headDY: 4,
  }),
  pointing_up: mk({armL: {a: 158, b: 8}, armR: {a: 12, b: -10}, pointL: 1, headTilt: -4}),
  shaking_head: mk({shake: 1, armR: {a: 6, b: -4}, armL: {a: 6, b: -4}, pitch: 0.1}),
  walking: mk({walk: 1}),
  running: mk({run: 1, lean: 4}),
  hand_chin: mk({armL: {a: 30, b: -148}, armR: {a: 10, b: -100}, headTilt: -6}),
  stop_hand: mk({armL: {a: 62, b: 62}, armR: {a: 10, b: -6}, lean: -4, headTilt: -6}),
  reaching: mk({armL: {a: 70, b: -10}, lean: 5, headTilt: 4}),
  arms_up: mk({armR: {a: 150, b: 18}, armL: {a: 150, b: 18}, headTilt: 0}),
  puppet: mk({shake: 1, armR: {a: 128, b: 22}, armL: {a: 118, b: 30}, pitch: 0.15, headTilt: 4}),
  puppet2: mk({shake: 1, armR: {a: 112, b: 30}, armL: {a: 134, b: 18}, pitch: 0.15, headTilt: -4}),
  reins: mk({armR: {a: 34, b: -70}, armL: {a: 44, b: -48}, lean: -5, headTilt: -4}),
  // ---- pose baru ----
  shrug: mk({armR: {a: 26, b: 78}, armL: {a: 26, b: 78}, shoulder: 1, headTilt: 7, headDY: 4}),
  whistling_unaware: mk({armR: {a: 5, b: -18}, armL: {a: 5, b: -18}, headTilt: -9, turn: 0.45, whistle: 1, lean: -2}),
  tapping_phone: mk({armL: {a: 18, b: -126}, armR: {a: 22, b: -112}, holdPhoneL: 1, faceGlow: 0.8, pitch: 0.4, headTilt: 4, headDY: 6, tap: 1}),
  pulled_by_collar: mk({lean: 13, headTilt: -12, armR: {a: 62, b: 34}, armL: {a: 30, b: 40}, legR: {a: 14, b: -18}, legL: {a: -6, b: 10}, pelvisY: 236, jitter: 1}),
  running_treadmill: mk({run: 1, lean: 7, headTilt: 3, pelvisY: 214}),
  sitting_floor_bored: mk({pelvisY: 44, torsoSY: 0.93, legR: {a: 96, b: -150}, legL: {a: 96, b: -150}, thighS: 0.62, shinS: 0.9,
    armL: {a: 32, b: -150}, armR: {a: 34, b: -40}, pitch: 0.18, headTilt: 9}),
  yawning: mk({armR: {a: 152, b: 34}, armL: {a: 152, b: 34}, yawn: 1, headTilt: -6, lean: -2}),
  hand_autopilot: mk({armR: {a: 78, b: -8}, armL: {a: 36, b: -128}, lean: 7, headTilt: 8, tremble: 1, turn: -0.4}),
  toss_windup: mk({armL: {a: 150, b: 44}, armR: {a: 30, b: -20}, lean: -7, holdPhoneL: 1, headTilt: 5, pelvisY: 220}),
  tossing_phone: mk({armL: {a: 112, b: -14}, armR: {a: 22, b: 10}, lean: 7, headTilt: -8}),
  fixing_collar: mk({armR: {a: 40, b: -158}, armL: {a: 40, b: -158}, headTilt: -5, shoulder: 0.3}),
  counting: mk({armL: {a: 52, b: -92}, armR: {a: 10, b: -8}, pointL: 1, headTilt: -5}),
  overwhelmed: mk({armR: {a: 118, b: -104}, armL: {a: 118, b: -104}, pelvisY: 210, lean: -3, headDY: 8, jitter: 0.6}),
  slouch: mk({torsoSY: 0.94, pitch: 0.45, headDY: 12, headTilt: 5, armR: {a: 3, b: -2}, armL: {a: 3, b: -2}, pelvisY: 222, lean: 3}),
  crouch_anticip: mk({pelvisY: 205, torsoSY: 0.96, armR: {a: 18, b: -30}, armL: {a: 18, b: -30}, headDY: 6, pitch: 0.15}),
  stand_tall: mk({pelvisY: 232, armR: {a: 12, b: -4}, armL: {a: 12, b: -4}, headTilt: -3, shoulder: -0.4}),
  // ---- pose video 30 hari ----
  carrying_weight: mk({pelvisY: 206, torsoSY: 0.9, armR: {a: 152, b: 26}, armL: {a: 152, b: 26}, legR: {a: 12, b: -22}, legL: {a: 12, b: -22},
    headDY: 16, pitch: 0.35, headTilt: 4, jitter: 0.5}),
  lying_on_bed_phone: mk({armL: {a: 150, b: -30}, armR: {a: 30, b: -20}, holdPhoneL: 1, faceGlow: 0.9, legR: {a: 2, b: 0}, legL: {a: 2, b: 0}}),
  sitting_bed_bored: mk({pelvisY: 150, legR: {a: 26, b: -30}, legL: {a: 26, b: -30}, thighS: 0.45, torsoSY: 0.95, lean: 3,
    armR: {a: 20, b: -40}, armL: {a: 30, b: -150}, pitch: 0.25, headTilt: 10, headDY: 6}),
  grabbing_phone: mk({armL: {a: 34, b: -112}, armR: {a: 10, b: -8}, holdPhoneL: 1, faceGlow: 0.8, pitch: 0.3, headTilt: 5, lean: 3}),
  shaking_cold: mk({armR: {a: 26, b: -132}, armL: {a: 26, b: -128}, shoulder: 0.8, pelvisY: 220, legR: {a: -3, b: 4}, legL: {a: -3, b: 4},
    jitter: 1.4, headDY: 8, pitch: 0.2}),
  hero_pose_cape: mk({armR: {a: 42, b: -112}, armL: {a: 42, b: -112}, lean: 0, headTilt: -7, legR: {a: 10, b: -4}, legL: {a: 10, b: -4},
    cape: 1, shoulder: -0.3}),
  cape_falls: mk({armR: {a: 22, b: 60}, armL: {a: 22, b: 60}, shoulder: 0.8, headTilt: 6, cape: 1, capeFall: 1}),
  slumped: mk({pelvisY: 140, legR: {a: 30, b: -24}, legL: {a: 34, b: -20}, thighS: 0.45, torsoSY: 0.9, lean: 12,
    armR: {a: 8, b: 0}, armL: {a: 14, b: 4}, pitch: 0.6, headTilt: 14, headDY: 14}),
  pacing: mk({walk: 1, armR: {a: 30, b: -130}, armL: {a: 10, b: -14}, headTilt: 4}),
  pushing_phone_away: mk({armL: {a: 74, b: 22}, armR: {a: 10, b: -8}, lean: -6, headTilt: -8, turn: -0.4}),
  blocking_hand: mk({armR: {a: 76, b: 58}, armL: {a: 12, b: -10}, lean: 5, headTilt: 8, turn: 0.45}),
  reading_focused: mk({armR: {a: 24, b: -118}, armL: {a: 24, b: -118}, pitch: 0.38, headDY: 6, headTilt: 3}),
  playing_guitar: mk({armL: {a: 30, b: -104}, armR: {a: 72, b: -34}, headTilt: 8, strum: 1, lean: 2}),
  workout: mk({armR: {a: 14, b: -150}, armL: {a: 12, b: -10}, curl: 1, pelvisY: 222, legR: {a: 12, b: -6}, legL: {a: 12, b: -6}}),
  holding_scissors: mk({armL: {a: 64, b: -58}, armR: {a: 10, b: -8}, headTilt: 4, snip: 1}),
  steering_wheel: mk({armR: {a: 30, b: -92}, armL: {a: 30, b: -92}, pelvisY: 150, legR: {a: 24, b: -30}, legL: {a: 24, b: -30}, thighS: 0.45}),
  sleeping: mk({armR: {a: 6, b: -20}, armL: {a: 30, b: -140}, sleep: 1, legR: {a: 4, b: -6}, legL: {a: 2, b: 0}}),
  waking_up: mk({armR: {a: 150, b: 30}, armL: {a: 150, b: 30}, headTilt: -5, lean: -2}),
  nervous_stand: mk({armR: {a: 18, b: -60}, armL: {a: 18, b: -60}, shoulder: 0.4, jitter: 0.4, headTilt: 3}),
  lying: mk({armR: {a: 6, b: 0}, armL: {a: 6, b: 0}, legR: {a: 2, b: 0}, legL: {a: 2, b: 0}}),
  // ---- pose video promo ----
  // meronta di dalam lilitan rantai: lengan terkunci di badan, badan menggeliat kiri-kanan
  struggling_chains: mk({armR: {a: 14, b: 12}, armL: {a: 14, b: 12}, pelvisY: 220, shoulder: 0.5, headTilt: -6, struggle: 1, jitter: 0.5,
    legR: {a: 9, b: -6}, legL: {a: 9, b: -6}}),
  // lepas: kedua lengan terentang ke atas-samping, dada membusung
  breaking_free: mk({armR: {a: 132, b: 18}, armL: {a: 132, b: 18}, pelvisY: 232, headTilt: -8, shoulder: -0.4,
    legR: {a: 12, b: -6}, legL: {a: 12, b: -6}}),
  // berpikir: tangan di dagu, tangan satunya menyangga siku
  thinking: mk({armL: {a: -58, b: -140}, armR: {a: 14, b: -112}, headTilt: -7, pitch: 0.08, headDY: 6}),
  // membuka peti (peti di depan badan): badan condong, kedua tangan memegang tepi tutup
  opening_chest: mk({armR: {a: 50, b: -28}, armL: {a: 50, b: -28}, pelvisY: 210, torsoSY: 0.97, lean: 0, pitch: 0.3, headDY: 6,
    legR: {a: 10, b: -8}, legL: {a: 10, b: -8}}),
  // mengangkat tutup peti ke atas
  lifting_lid: mk({armR: {a: 58, b: 52}, armL: {a: 58, b: 52}, pelvisY: 226, pitch: 0.1, headTilt: -3, shoulder: 0.2,
    legR: {a: 10, b: -6}, legL: {a: 10, b: -6}}),
  // menunjuk ke samping (kanan layar)
  pointing_side: mk({armL: {a: 86, b: 6}, armR: {a: 10, b: -12}, pointL: 1, headTilt: 4, turn: 0.35, lean: -2}),
  // ---- pose video 3 fase ----
  groom_standing: mk({armR: {a: 16, b: -58}, armL: {a: 16, b: -62}, headTilt: -2, shoulder: -0.2, pelvisY: 230}),
  holding_phone_smug: mk({armL: {a: 22, b: -128}, armR: {a: 26, b: -96}, holdPhoneL: 1, faceGlow: 0.7, lean: -3, headTilt: -6, pitch: 0.2}),
  yawning_at_desk: mk({pelvisY: 150, legR: {a: 32, b: -40}, legL: {a: 32, b: -40}, thighS: 0.45, armR: {a: 150, b: 34}, armL: {a: 26, b: -70},
    yawn: 1, headTilt: -8, lean: -3}),
  sitting_blank_on_prayer_mat: mk({pelvisY: 46, torsoSY: 0.95, legR: {a: 98, b: -150}, legL: {a: 98, b: -150}, thighS: 0.62, shinS: 0.9,
    armR: {a: 26, b: -38}, armL: {a: 26, b: -38}, pitch: 0.12, headDY: 4}),
  climbing_stairs: mk({walk: 1, lean: 7, headTilt: 3, pitch: -0.1}),
  slamming_desk: mk({armR: {a: 34, b: -56}, armL: {a: 34, b: -56}, lean: 9, pelvisY: 216, headTilt: 0, shoulder: 0.6, pitch: 0.15}),
  rolling_dice: mk({armL: {a: 74, b: -58}, armR: {a: 12, b: -10}, headTilt: 4, lean: 2, dice: 1}),
  sunglasses_relax: mk({pelvisY: 150, legR: {a: 40, b: -30}, legL: {a: 22, b: -48}, thighS: 0.45, armR: {a: 152, b: 128}, armL: {a: 152, b: 128},
    lean: -6, headTilt: -4, shades: 1}),
  stiff_while_hugged: mk({armR: {a: 3, b: 0}, armL: {a: 30, b: -112}, holdPhoneL: 1, faceGlow: 0.5, shoulder: 0.6, pitch: 0.25, headTilt: 2}),
  comparing_phone: mk({armL: {a: 46, b: -96}, armR: {a: 10, b: -14}, holdPhoneL: 1, faceGlow: 0.6, turn: 0.4, headTilt: 5, pitch: 0.1}),
  looming: mk({pelvisY: 236, lean: 7, shoulder: -0.3, pitch: 0.3, headDY: -4, armR: {a: 20, b: -16}, armL: {a: 20, b: -16},
    legR: {a: 8, b: -4}, legL: {a: 8, b: -4}}),
  sitting_relaxed_phone: mk({pelvisY: 150, legR: {a: 34, b: -40}, legL: {a: 30, b: -44}, thighS: 0.45, lean: -6, armL: {a: 22, b: -126},
    armR: {a: 30, b: -26}, holdPhoneL: 1, faceGlow: 1, pitch: 0.3, headTilt: 4}),
  // ---- pose video umur25 ----
  blowing_candle: mk({lean: 9, pitch: 0.35, headDY: 10, armR: {a: 16, b: -40}, armL: {a: 16, b: -40}, puff: 1, pelvisY: 220}),
  holding_phone_hidden: mk({armL: {a: -16, b: 34}, behind: 1, armR: {a: 10, b: -14}, shoulder: 0.4, headTilt: 6, turn: -0.3, pitch: 0.1}),
  sitting_dinner_table: mk({pelvisY: 150, legR: {a: 32, b: -40}, legL: {a: 32, b: -40}, thighS: 0.45, armR: {a: 32, b: -78}, armL: {a: 32, b: -78}, pitch: 0.1}),
  slamming_table: mk({pelvisY: 150, legR: {a: 32, b: -40}, legL: {a: 32, b: -40}, thighS: 0.45, armR: {a: 40, b: -50}, armL: {a: 40, b: -50},
    lean: 8, shoulder: 0.6, pitch: 0.15}),
  pointing_angry: mk({armL: {a: 82, b: 2}, pointL: 1, armR: {a: 14, b: -40}, lean: 6, headTilt: -4, shoulder: 0.3}),
  standing_tense: mk({armR: {a: 10, b: -24}, armL: {a: 10, b: -24}, shoulder: 0.55, jitter: 0.35, pelvisY: 226, headDY: 4}),
  walking_street: mk({walk: 1, armR: {a: 6, b: -30}, armL: {a: 6, b: -30}, headTilt: 3}),
  sitting_bus_stop: mk({pelvisY: 150, legR: {a: 26, b: -30}, legL: {a: 26, b: -30}, thighS: 0.45, armR: {a: 22, b: -46}, armL: {a: 22, b: -46}, pitch: 0.12, lean: 2}),
  being_dragged: mk({lean: -16, armR: {a: 70, b: -20}, armL: {a: 96, b: -10}, legR: {a: 26, b: -10}, legL: {a: -10, b: 8}, pelvisY: 214, headTilt: 10, struggle: 0.4}),
  sitting_meeting: mk({pelvisY: 150, legR: {a: 30, b: -40}, legL: {a: 30, b: -40}, thighS: 0.45, armR: {a: 30, b: -84}, armL: {a: 30, b: -84}, pitch: 0.05}),
  scratching_head: mk({armL: {a: 130, b: 120}, armR: {a: 10, b: -14}, headTilt: 8, turn: 0.2}),
  looking_down: mk({pitch: 0.6, headDY: 12, headTilt: 6, armR: {a: 4, b: -6}, armL: {a: 4, b: -6}, shoulder: 0.3}),
  swiping_phone: mk({armL: {a: 18, b: -126}, armR: {a: 24, b: -110}, holdPhoneL: 1, faceGlow: 0.9, pitch: 0.4, headTilt: 4, headDY: 6, tap: 1}),
  // ---- pose video otak bodoh ----
  // tangan kanan dirantai ke HP di tangan kiri; badan menarik mundur, meronta
  chained_to_phone: mk({armL: {a: 56, b: -40}, armR: {a: 40, b: -30}, holdPhoneL: 1, faceGlow: 0.7, lean: -7, pitch: 0.15, headTilt: -6,
    struggle: 0.55, legR: {a: 12, b: -8}, legL: {a: 4, b: -2}, pelvisY: 222}),
  // berdiri diam, menengadah (one shot): lengan lemas, dagu naik
  standing_still_lookup: mk({armR: {a: 5, b: -4}, armL: {a: 5, b: -4}, pitch: -0.22, headTilt: -2, headDY: -2}),
  // duduk belajar di meja: tangan kiri memegang pensil di atas buku, tangan kanan menahan buku
  sitting_desk_study: mk({pelvisY: 150, legR: {a: 32, b: -40}, legL: {a: 32, b: -40}, thighS: 0.45, shinS: 1.0,
    armR: {a: 30, b: -82}, armL: {a: 36, b: -96}, pitch: 0.35, headDY: 8, headTilt: 3, lean: 4}),
  // lari di roda hamster (roda digambar di belakang badan)
  running_hamster_wheel: mk({run: 1, lean: 8, headTilt: 4, pelvisY: 214}),
  // tangan ditarik tali boneka ke depan-atas (ke HP), badan menolak ke belakang
  puppet_pulled: mk({armL: {a: 104, b: 14}, armR: {a: 64, b: 30}, lean: -8, headTilt: 8, turn: -0.35, pelvisY: 222, jitter: 0.5,
    legR: {a: 14, b: -10}, legL: {a: 2, b: 0}}),
  // tinju mengepal di samping badan, bahu naik, gemetar menahan marah
  fist_clenched: mk({armR: {a: 22, b: -62}, armL: {a: 22, b: -62}, shoulder: 0.65, tremble: 1, jitter: 0.45, pelvisY: 224, headDY: 4, pitch: 0.08,
    legR: {a: 10, b: -6}, legL: {a: 10, b: -6}}),
  // duduk rapat, kosong: tangan diam di meja, kepala lurus tak bergerak
  sitting_meeting_blank: mk({pelvisY: 150, legR: {a: 30, b: -40}, legL: {a: 30, b: -40}, thighS: 0.45, armR: {a: 26, b: -80}, armL: {a: 26, b: -80},
    pitch: 0.02, headTilt: 1}),
  // rebahan nunda kerja: bersandar jauh ke belakang di kursi, lengan menjuntai, kaki selonjor
  procrastinating_slumped: mk({pelvisY: 118, legR: {a: 40, b: -20}, legL: {a: 46, b: -16}, thighS: 0.45, torsoSY: 0.86, lean: 5,
    armR: {a: 16, b: 4}, armL: {a: 20, b: 6}, pitch: -0.12, headTilt: -16, headDY: 14, shoulder: 0.45}),
  // jalan di treadmill (treadmill digambar di bawah kaki)
  walking_treadmill: mk({walk: 1, pelvisY: 252, lean: 3, armR: {a: 8, b: -24}, armL: {a: 8, b: -24}, headTilt: 3, pitch: 0.15}),
  // kepala tertunduk dalam, bahu jatuh
  // ---- pose video 30 hari 16:9 (BARU; lihat preview/used_assets.md) ----
  // rebahan di meja MRI (scene memutar karakter -90°): tangan terlipat di perut, kepala sedikit terangkat melirik
  sliding_into_mri: mk({armR: {a: 32, b: -118}, armL: {a: 30, b: -124}, legR: {a: 3, b: 0}, legL: {a: 1, b: 0}, headTilt: -14, pitch: -0.1}),
  // membungkuk mengunci laci: tangan kiri memutar kunci di depan-bawah, tangan kanan menekan permukaan laci
  locking_drawer: mk({pelvisY: 206, lean: 10, torsoSY: 0.96, armL: {a: 34, b: -46}, armR: {a: 46, b: -18}, pitch: 0.35, headDY: 6,
    legR: {a: 14, b: -16}, legL: {a: 8, b: -10}}),
  // badan menyamping 3/4, kepala menoleh melirik kamera, tangan kanan di dagu (licik), tangan kiri santai di belakang
  glancing_at_camera: mk({turn: 0.55, armR: {a: 22, b: -142}, armL: {a: -8, b: 18}, headTilt: 6, shoulder: 0.25, lean: -2}),
  // duduk menyamping di lantai, satu lutut naik, lengan kiri terangkat menyoret tembok dengan kapur
  tally_marks_on_wall: mk({pelvisY: 48, torsoSY: 0.94, legR: {a: 70, b: -150}, legL: {a: 108, b: -96}, thighS: 0.62, shinS: 0.92,
    armL: {a: 124, b: -34}, armR: {a: 34, b: -70}, turn: 0.4, headTilt: -8, pitch: -0.1, lean: 4}),
  // jalan melawan angin: badan condong jauh ke depan, lengan kanan melindungi wajah, lengan kiri tertarik ke belakang
  walking_against_wind: mk({walk: 0.55, lean: 15, armR: {a: 118, b: -138}, armL: {a: 34, b: 14}, headTilt: 9, pitch: 0.3, pelvisY: 220, jitter: 0.4}),
  // memantulkan bola ke tembok: lengan kiri melempar (berayun), tangan kanan di pinggang
  bouncing_ball_on_wall: mk({armL: {a: 62, b: -34}, armR: {a: 32, b: -112}, turn: 0.35, lean: 2, bounce: 1, headTilt: 3}),
  // menangkap HP yang meluncur: condong, telapak kiri terbuka rendah ke depan, menatap ke bawah
  catching_sliding_phone: mk({lean: 7, armL: {a: 46, b: -22}, armR: {a: 14, b: -24}, pitch: 0.36, headDY: 6, pelvisY: 220, turn: 0.3}),
  // menutup tirai, PUNGGUNG ke kamera: kedua lengan terangkat menarik tirai
  closing_curtain: mk({back: 1, armR: {a: 142, b: 12}, armL: {a: 104, b: 22}, lean: -3, legR: {a: 8, b: -4}, legL: {a: 6, b: -2}}),
  // memeluk diri sendiri sambil menggaruk lengan (gelisah sakau)
  hugging_self_scratching_arm: mk({armR: {a: 30, b: -132}, armL: {a: 26, b: -122}, scratch: 1, shoulder: 0.7, jitter: 0.6, pitch: 0.2, headDY: 6, pelvisY: 222}),
  // mondar-mandir sambil memeluk lengan sendiri (bayangan dobel digambar di scene)
  pacing_shadow_double: mk({walk: 1, armR: {a: 28, b: -126}, armL: {a: 26, b: -118}, shoulder: 0.5, pitch: 0.15, headTilt: 5}),
  // sok mengangkat barbel raksasa di atas kepala (barbel balon): siku ditekuk lebar, kaki melebar
  lifting_balloon_barbell: mk({armR: {a: 150, b: 54}, armL: {a: 150, b: 54}, pelvisY: 216, legR: {a: 16, b: -12}, legL: {a: 16, b: -12}, headTilt: -6, pitch: -0.15}),
  // memutar termostat dinding di samping kanan layar: lengan kiri terentang setinggi bahu
  adjusting_wall_thermostat: mk({armL: {a: 84, b: -26}, armR: {a: 12, b: -16}, turn: 0.45, headTilt: -4, lean: 3}),
  // duduk merosot di bangku, payung tertutup bersandar di bahu, kepala miring
  slumped_on_bench_with_umbrella: mk({pelvisY: 138, legR: {a: 38, b: -28}, legL: {a: 30, b: -36}, thighS: 0.45, torsoSY: 0.9, lean: 6,
    armL: {a: 22, b: -60}, armR: {a: 18, b: 6}, headTilt: 13, pitch: 0.4, headDY: 10, shoulder: 0.3}),
  // duduk tegak di bangku, kaki kiri mengetuk-ngetuk, jari kanan mengetuk bangku
  tapping_foot_restless: mk({pelvisY: 150, legR: {a: 30, b: -40}, legL: {a: 22, b: -30}, thighS: 0.45, armR: {a: 30, b: 16}, armL: {a: 26, b: -96},
    footTap: 1, tap: 0.6, headTilt: -4, jitter: 0.3}),
  // membuang HP ke tong sampah: ayunan underhand ke samping-bawah, badan agak membungkuk
  tossing_phone_in_bin: mk({lean: 9, armL: {a: 58, b: 14}, armR: {a: 18, b: -36}, pitch: 0.3, turn: 0.35, pelvisY: 220, legR: {a: 12, b: -10}, legL: {a: 6, b: -4}}),
  // jogging ringan masuk frame: lengan ditekuk 90° rapat badan, langkah pendek memantul
  jogging_in: mk({run: 0.55, lean: 4, armR: {a: 10, b: -40}, armL: {a: 10, b: -40}, headTilt: -2, pitch: -0.05}),
  // menahan pintu (di kanan layar): kedua tangan mendorong ke samping, kaki memasang kuda-kuda
  holding_door_shut: mk({lean: -12, armR: {a: 92, b: -42}, armL: {a: 94, b: -16}, legR: {a: 22, b: -14}, legL: {a: -6, b: 6}, pelvisY: 214, turn: 0.5, shoulder: 0.4, struggle: 0.25}),
  // memanah: lengan kanan lurus memegang busur ke kiri layar, tangan kiri menarik tali ke pipi
  archery_draw: mk({armR: {a: 90, b: 0}, armL: {a: 82, b: -150}, turn: -0.5, headTilt: 2, lean: -2, legR: {a: 14, b: -6}, legL: {a: 10, b: -4}}),
  // menerbangkan layangan: tangan kiri terangkat memegang benang, tangan kanan menaungi mata, menengadah
  flying_kite: mk({armL: {a: 138, b: -22}, armR: {a: 150, b: -158}, headTilt: -8, pitch: -0.25, lean: -3}),
  // menyambar tongkat estafet sambil lari: tangan kiri maju memegang tongkat tegak
  grabbing_relay_baton: mk({run: 0.85, lean: 7, armL: {a: 66, b: -50}, armR: {a: 20, b: -40}, headTilt: -3}),
  // bangun & ngulet di kasur: duduk, kedua lengan merentang ke atas-samping, badan meliuk
  waking_up_stretching: mk({pelvisY: 150, legR: {a: 40, b: -38}, legL: {a: 36, b: -42}, thighS: 0.45, armR: {a: 136, b: 30}, armL: {a: 128, b: 40},
    yawn: 0.7, lean: 7, headTilt: -10}),
  // mengikuti jejak kaki bercahaya: jalan pelan menunduk, lengan sedikit terbuka menjaga keseimbangan
  following_glowing_footsteps: mk({walk: 0.75, pitch: 0.5, headDY: 8, armR: {a: 30, b: -12}, armL: {a: 30, b: -12}, lean: 3}),
  // berdiri tegak dada dibusungkan, kepalan di pinggang depan, kaki lebar
  standing_tall_chest_out: mk({pelvisY: 236, shoulder: -0.5, armR: {a: 26, b: -96}, armL: {a: 26, b: -96}, legR: {a: 11, b: -4}, legL: {a: 11, b: -4},
    headTilt: -6, pitch: -0.12, torsoSY: 1.03}),
  // menyajikan link: telunjuk kiri menunjuk ke atas-serong, tangan kanan terbuka menyajikan
  presenting_link_up: mk({armL: {a: 140, b: 2}, pointL: 1, armR: {a: 54, b: -64}, lean: -3, turn: 0.25, headTilt: -5}),
  // pose DIAM baru (pengganti standing_relaxed lama): jempol di saku depan, berat badan bergeser
  idle_thumbs_in_pockets: mk({armR: {a: 16, b: -42}, armL: {a: 16, b: -42}, shoulder: 0.15, headTilt: 3, legR: {a: 6, b: -3}, legL: {a: 2, b: -1}}),
  // diam baru: kedua tangan bertaut rendah di depan perut
  idle_hands_clasped_front: mk({armR: {a: 20, b: -72}, armL: {a: 20, b: -72}, headTilt: -2, pitch: 0.05, shoulder: 0.1}),
  // diam baru: menyimak, kepala miring, satu tangan di saku belakang, satu menggantung santai
  listening_head_tilt: mk({armR: {a: -6, b: 14}, armL: {a: 10, b: -16}, headTilt: 9, turn: 0.2, lean: -1, legR: {a: 3, b: -2}, legL: {a: 8, b: -6}}),
  // thumbnail: kedua tangan terentang ke samping-bawah memegang ujung teks judul
  holding_text_edges: mk({armR: {a: 44, b: 4}, armL: {a: 44, b: 4}, shoulder: 0.3, headTilt: 0, pitch: -0.04, headDY: -2}),
  // ---- pose video NIKAH DENGAN PECANDU (BARU; lihat preview/used_assets.md) ----
  // duduk bersila di meja akad (koko+peci), condong ke kiri, tangan kanan menjabat ke depan-kiri (tangan wali digambar props)
  shaking_hands_akad: mk({pelvisY: 62, torsoSY: 0.97, legR: {a: 98, b: -152}, legL: {a: 98, b: -152}, thighS: 0.6, shinS: 0.9,
    armR: {a: 74, b: -22}, armL: {a: 24, b: -58}, lean: -7, headTilt: -5, pitch: 0.12, turn: -0.35, pump: 1}),
  // duduk bersila, kedua tangan di depan dada: tangan kanan menyangga tangan pengantin, tangan kiri menyelipkan cincin
  slipping_ring: mk({pelvisY: 62, torsoSY: 0.97, legR: {a: 98, b: -152}, legL: {a: 98, b: -152}, thighS: 0.6, shinS: 0.9,
    armR: {a: 50, b: -64}, armL: {a: 30, b: -118}, lean: -4, headTilt: 6, pitch: 0.32, headDY: 6, turn: -0.2}),
  // berdiri oleng di bawah pusaran khayalan: kedua lengan menaungi kepala, badan terombang-ambing
  standing_in_fantasy_swirl: mk({armR: {a: 142, b: 37}, armL: {a: 104, b: 22}, pelvisY: 218, legR: {a: 13, b: -10}, legL: {a: 9, b: -6},
    wobble: 1, jitter: 0.25, headTilt: 8, pitch: -0.12, shoulder: 0.3, lean: -3}),
  // tangan kanan menyangga rumah kartu di telapak, tangan kiri memegang HP rendah; kepala melirik ke HP
  holding_house_of_cards: mk({armR: {a: 52, b: -66}, armL: {a: 12, b: -58}, turn: 0.4, pitch: 0.34, headTilt: 8, headDY: 4, lean: 2}),
  // rebahan di sandaran tangan sofa (badan diputar -62°), HP diangkat di depan wajah, satu lutut naik
  lounging_on_armrest_phone: mk({roll: -64, liftY: 112, armL: {a: 34, b: -150}, armR: {a: 22, b: 8}, legR: {a: 6, b: -2}, legL: {a: 30, b: -58},
    faceGlow: 1, headTilt: 10, pitch: 0.15, turn: 0.2}),
  // tangan kanan (bersarung tangan karet tebal) diulur datar, tangan kiri di saku, wajah berpaling
  wearing_thick_gloves: mk({armR: {a: 62, b: -30}, armL: {a: 14, b: -36}, gloves: 1, turn: 0.45, headTilt: -5, lean: 3}),
  // headphone besar, tangan kiri menekan headphone, tangan kanan memegang HP di dada, kepala mengangguk ikut musik
  earphones_ignoring: mk({armL: {a: 34, b: -158}, armR: {a: 22, b: -118}, nod: 1, turn: 0.3, headTilt: -4, pitch: 0.1}),
  // badan 3/4 menghadap HP (kiri), lengan kiri terulur ke kanan mencentang daftar di kulkas tanpa menoleh
  ticking_checklist_blindly: mk({armL: {a: 82, b: -34}, armR: {a: 22, b: -120}, turn: -0.55, pitch: 0.32, headDY: 4, headTilt: 4, lean: 3}),
  // duduk di tepi ranjang, tangan di lutut, kepala menoleh bolak-balik antara lampu tidur & HP
  comparing_two_lights: mk({pelvisY: 150, legR: {a: 28, b: -34}, legL: {a: 28, b: -34}, thighS: 0.45, armR: {a: 22, b: -48}, armL: {a: 22, b: -48},
    swing: 1, pitch: 0.1, shoulder: 0.25}),
  // punggung ke kamera, lengan bersedekap (siku menonjol), bahu naik kedinginan; embun beku di punggung (props)
  back_turned_frosty: mk({back: 1, armR: {a: 24, b: -124}, armL: {a: 24, b: -120}, shoulder: 0.55, pelvisY: 224, headTilt: 4, jitter: 0.15}),
  // melempar kerikil overhand (siklus), tangan kanan menggenggam kerikil di dada
  throwing_pebbles: mk({armL: {a: 140, b: 44}, armR: {a: 26, b: -112}, throwArm: 1, turn: 0.35, lean: 4, legR: {a: 14, b: -8}, legL: {a: 4, b: -2}}),
  // tidur pulas miring membelakangi (badan diputar -90°, kepala ke kiri), selimut sebahu
  sleeping_soundly_back_turned: mk({roll: -90, liftY: 150, back: 1, sleep: 1, armR: {a: 18, b: -60}, armL: {a: 16, b: -70},
    legR: {a: 8, b: -24}, legL: {a: 4, b: -30}, headTilt: -6}),
  // condong ke depan, tangan kiri menempel stiker "AMAN" ke lampu peringatan, tangan kanan memegang lembar stiker
  sticking_sticker_on_warning_light: mk({lean: 9, armL: {a: 66, b: -30}, armR: {a: 26, b: -104}, pitch: 0.2, turn: 0.3, headTilt: 6, pelvisY: 222}),
  // dua tangan memegang teropong di depan mata, badan condong mencari, kepala menyapu pelan
  peering_through_binoculars: mk({armR: {a: 148, b: 95}, armL: {a: 148, b: 95}, lean: 6, swing: 0.25, pitch: -0.05, headDY: -2}),
  // lari kecil mengejar, kedua tangan menangkup ke depan-atas (selalu meleset)
  chasing_fireflies: mk({run: 0.6, lean: 9, armR: {a: 40, b: -60}, armL: {a: 135, b: 37}, headTilt: -8, pitch: -0.22, turn: 0.3}),
  // menekan tombol lift setinggi bahu (kanan layar) dengan telunjuk, badan 3/4, menengadah ke panel
  pressing_elevator_button_up: mk({armL: {a: 92, b: -26}, pointL: 1, armR: {a: 18, b: -54}, turn: 0.4, pitch: -0.2, headTilt: -4, lean: 2}),
  // mengangkat perisai bulat besar dengan dua tangan, kuda-kuda, badan bersembunyi di baliknya
  raising_huge_shield: mk({armR: {a: 54, b: -76}, armL: {a: 54, b: -76}, pelvisY: 210, legR: {a: 17, b: -14}, legL: {a: 17, b: -14}, lean: -4,
    headDY: 10, pitch: 0.1, shoulder: 0.5}),
  // membanting pintu: lengan kiri mendorong keras ke kanan, badan berputar & condong ke pintu, langkah masuk
  slamming_door_shut: mk({armL: {a: 96, b: -14}, armR: {a: 30, b: 20}, push: 1, turn: 0.55, lean: 11, legR: {a: 20, b: -16}, legL: {a: -4, b: 4},
    pelvisY: 220, headTilt: 6}),
  // kedua telapak menekan pelipis (siku ke depan), bahu naik, gemetar; kabel kusut di kepala (props)
  head_full_of_tangled_wires: mk({armR: {a: 133, b: 80}, armL: {a: 133, b: 80}, shoulder: 0.6, jitter: 0.5, pitch: 0.08, headDY: 4}),
  // berdiri kaku, kepalan di samping, awan badai kecil melayang di atas kepala (props)
  storm_cloud_head: mk({armR: {a: 10, b: -28}, armL: {a: 10, b: -28}, shoulder: 0.45, pelvisY: 224, pitch: 0.18, headDY: 4, tremble: 0.4}),
  // pamer cincin: tangan kiri diangkat di depan dada (punggung tangan ke kamera), tangan kanan di saku, dagu naik (kabel charger dari cincin ke HP: props)
  flaunting_ring_hand: mk({armL: {a: 38, b: -124}, armR: {a: 16, b: -42}, headTilt: -7, pitch: -0.08, turn: 0.22, lean: -2, legR: {a: 7, b: -3}, legL: {a: 2, b: -1}}),
  // diam kedinginan/cuek: tangan di saku pinggang, bahu terangkat, dagu turun (pose netral BARU)
  pockets_shoulders_up: mk({armR: {a: 8, b: -34}, armL: {a: 8, b: -34}, shoulder: 0.65, pitch: 0.16, headTilt: -4, lean: -2, legR: {a: 6, b: -2}, legL: {a: 3, b: -1}}),
  // meledak: dua kepalan terangkat di depan dada, siku terbuka, condong maju, gemetar
  fists_up_shouting: mk({armR: {a: 42, b: -96}, armL: {a: 42, b: -96}, lean: 7, shoulder: 0.4, pitch: -0.06, tremble: 0.8, jitter: 0.3, legR: {a: 13, b: -8}, legL: {a: 9, b: -4}}),
  // menuang botol: lengan kanan terangkat ke depan-kiri (botol digambar ilustrasi), tangan kiri di saku
  pouring_from_bottle: mk({armR: {a: 100, b: -20}, armL: {a: 14, b: -40}, turn: -0.4, headTilt: 6, pitch: 0.2, lean: -3}),
  // ---- pose video SUAMI PENGECUT (BARU) ----
  // ngumpet di balik pintu (pintu di KANAN layar, digambar scene di depan badan): kepala condong keluar ke KIRI tepi pintu, ngintip ke kiri
  hiding_behind_door: mk({lean: -12, armL: {a: 40, b: -104}, armR: {a: 8, b: -14}, turn: -0.6, headTilt: -10, pitch: 0.05, pelvisY: 222,
    legR: {a: 6, b: -4}, legL: {a: 10, b: -6}, shoulder: 0.35}),
  // ngelepas name tag dari dada (kiri layar) dengan tangan kanan, menunduk melihatnya
  peeling_off_badge: mk({armR: {a: 28, b: -128}, armL: {a: 8, b: -14}, pitch: 0.48, headDY: 8, headTilt: -6, shoulder: 0.3, turn: -0.2}),
  // berbalik ke pintu (kanan layar) memutar kunci dengan tangan kiri, HP menyala di tangan kanan dekat dada
  locking_bathroom_door: mk({armL: {a: 66, b: -34}, armR: {a: 22, b: -112}, turn: 0.55, lean: 3, pitch: 0.08, headTilt: 4, legR: {a: 8, b: -4}, legL: {a: 4, b: -2}}),
  // duduk di tutup kloset (berpakaian lengkap), dua tangan memegang HP di depan dada, menunduk, wajah kena glow pink
  sitting_on_toilet_lid_with_phone: mk({pelvisY: 150, legR: {a: 30, b: -38}, legL: {a: 30, b: -38}, thighS: 0.45, armR: {a: 22, b: -114}, armL: {a: 22, b: -114}, pitch: 0.42, headDY: 8, lean: 4, faceGlow: 1, tap: 0.6, shoulder: 0.25}),
  // rebahan (badan diputar -90°, kepala ke kiri) membelakangi istri, satu tangan terangkat nguap dibuat-buat; selimut sedada
  lying_turned_away_fake_yawn: mk({roll: -90, liftY: 150, yawn: 1, armR: {a: 150, b: 40}, armL: {a: 14, b: -30}, headTilt: -6, turn: -0.4,
    legR: {a: 4, b: -6}, legL: {a: 2, b: -2}}),
  // rebahan, tangan kiri menjulur ke bawah kasur menunjuk tas kerja di lantai
  pointing_at_work_bag: mk({roll: -90, liftY: 150, armL: {a: -38, b: 8}, pointL: 1, armR: {a: 14, b: -30}, headTilt: 8, turn: 0.3, pitch: 0.1,
    legR: {a: 4, b: -6}, legL: {a: 2, b: -2}}),
  // tidur pulas (kepala ke kiri) sambil memegang HP di atas selimut
  sleeping_with_phone: mk({roll: -90, liftY: 150, sleep: 1, armL: {a: 30, b: -140}, armR: {a: 8, b: -20}, headTilt: -4, legR: {a: 4, b: -6}, legL: {a: 2, b: -2}}),
  // berdiri di samping kloset (kanan layar), tangan kiri menekan tuas flush, menunduk
  flushing_toilet: mk({armL: {a: 48, b: -22}, armR: {a: 8, b: -16}, turn: 0.45, pitch: 0.4, headDY: 6, headTilt: 6, lean: 6, shoulder: 0.3, pelvisY: 224}),
  // duduk di depan meja dokter, tangan di pangkuan, bahu naik, menunduk malu
  sitting_at_doctor_desk: mk({pelvisY: 150, legR: {a: 30, b: -38}, legL: {a: 30, b: -38}, thighS: 0.45, armR: {a: 20, b: -64}, armL: {a: 20, b: -64}, pitch: 0.5, headDY: 10, shoulder: 0.45, headTilt: 5, lean: 3}),
  // rebahan telentang lemas (kepala ke kiri), lengan terkulai, kepala menoleh malu; selimut sepinggang
  lying_limp_on_bed: mk({roll: -90, liftY: 150, armR: {a: 46, b: -8}, armL: {a: 38, b: 6}, headTilt: 12, turn: -0.5, legR: {a: 8, b: -4}, legL: {a: 4, b: 0}}),
  // mencengkeram HP erat di depan muka, badan condong, melotot semangat
  gripping_phone_eyes_wide: mk({armR: {a: 26, b: -130}, armL: {a: 26, b: -130}, lean: 7, pitch: 0.12, faceGlow: 1, jitter: 0.5, tap: 1, shoulder: 0.4, pelvisY: 220,
    legR: {a: 10, b: -8}, legL: {a: 8, b: -6}}),
  // duduk di kursi ujung meja makan, lengan di meja, menoleh ke keluarga (kanan layar) yang tak menoleh balik
  sitting_head_of_table_ignored: mk({pelvisY: 150, legR: {a: 30, b: -38}, legL: {a: 30, b: -38}, thighS: 0.45, armR: {a: 30, b: -84}, armL: {a: 30, b: -84}, shoulder: 0.3, headTilt: 6, turn: 0.42, pitch: 0.1}),
  // duduk bersedekap dingin di meja makan, bahu naik, berembun beku
  frosty_at_dinner: mk({pelvisY: 150, legR: {a: 30, b: -38}, legL: {a: 30, b: -38}, thighS: 0.45, armR: {a: 14, b: -118}, armL: {a: 14, b: -112}, shoulder: 0.5, jitter: 0.15, headTilt: -4, turn: -0.3, pitch: 0.05}),
  // setengah berdiri dari kursi, telapak kanan di meja, tangan kiri terangkat menggertak (TANPA memukul), teriak
  shouting_at_table: mk({pelvisY: 205, lean: 10, armR: {a: 40, b: -40}, armL: {a: 74, b: -112}, shoulder: 0.4, tremble: 0.5, headTilt: -5, pitch: -0.05,
    legR: {a: 16, b: -24}, legL: {a: 12, b: -20}}),
  // rebahan di sofa (kepala ke kiri), tangan di belakang kepala, satu lutut naik, menatap langit-langit
  lying_on_sofa_staring: mk({roll: -90, liftY: 140, armR: {a: 160, b: 112}, armL: {a: 24, b: -60}, legR: {a: 4, b: -4}, legL: {a: 34, b: -64}, pitch: -0.2, headTilt: -4}),
  // membuang HP ke tong sampah (kanan layar): lengan kiri terulur di atas tong, telapak terbuka melepas
  tossing_phone_in_trash: mk({lean: 8, armL: {a: 66, b: 6}, armR: {a: 14, b: -30}, turn: 0.42, pitch: 0.25, headTilt: 4, pelvisY: 222, legR: {a: 12, b: -10}, legL: {a: 6, b: -4}}),
  // merangkul istri (kanan layar) di jendela: lengan kiri melingkar di bahu istri, kepala miring mendekat
  hugging_wife_at_window: mk({armL: {a: 112, b: -78}, armR: {a: 10, b: -16}, turn: 0.35, headTilt: 9, lean: 3}),
  head_down: mk({pitch: 0.9, headDY: 20, headTilt: 4, armR: {a: 2, b: -2}, armL: {a: 2, b: -2}, shoulder: 0.55, torsoSY: 0.96, pelvisY: 224}),
} as Record<PoseName, Pose>;

/* ---- video klip: IK 2 tulang untuk pose presenter ----
 * Target tangan (hx, hy) di koordinat torso (pinggul = 0,0; bahu = (+-66, -156); pusat kepala = (0, -296);
 * mulut y -240; dahi y -340; x positif = kanan layar). out = siku ke luar (1) atau ke dalam (0). */
const ikArm = (side: -1 | 1, hx: number, hy: number, out = 1): Limb => {
  const S = {x: side * 66, y: -156};
  const dx = hx - S.x, dy = hy - S.y;
  const d = Math.min(161.5, Math.max(8, Math.hypot(dx, dy)));
  const deg = (r: number) => (r * 180) / Math.PI;
  const g0 = deg(Math.atan2(dx, dy));
  const al = deg(Math.acos(Math.min(1, Math.max(-1, (84 * 84 + d * d - 78 * 78) / (2 * 84 * d)))));
  const el = (g: number) => ({x: S.x + Math.sin((g * Math.PI) / 180) * 84, y: S.y + Math.cos((g * Math.PI) / 180) * 84});
  const c1 = g0 + al, c2 = g0 - al;
  const pick = (side * el(c1).x > side * el(c2).x) === (out === 1) ? c1 : c2;
  const E = el(pick);
  const T = {x: S.x + Math.sin((g0 * Math.PI) / 180) * d, y: S.y + Math.cos((g0 * Math.PI) / 180) * d};
  const g2 = deg(Math.atan2(T.x - E.x, T.y - E.y));
  return {a: pick * side, b: (g2 - pick) * side};
};
const REST_R = ikArm(-1, -150, -40), REST_L = ikArm(1, 150, -40);
Object.assign(POSES, {
  presenter_idle: mk({armR: REST_R, armL: REST_L, headTilt: -2}),
  // menunjuk ke kartu di atas: lengan kiri (kanan layar) naik, telunjuk ke atas-dalam
  pointing_at_card: mk({armL: ikArm(1, 150, -392), armR: REST_R, pointL: 1, headTilt: -5, pitch: -0.2, turn: 0.12}),
  // telunjuk berdiri di samping wajah ("ide!")
  finger_up_idea: mk({armL: ikArm(1, 128, -300), armR: REST_R, pointL: 1, headTilt: 6, turn: -0.05}),
  hands_on_cheeks_shocked: mk({armR: ikArm(-1, -70, -262), armL: ikArm(1, 70, -262), palmR: 1, palmL: 1, shoulder: 0.35}),
  // telapak kiri menutup dahi, kepala tertunduk
  facepalm: mk({armL: ikArm(1, 14, -352), armR: REST_R, palmL: 1, pitch: 0.28, headTilt: 7, shoulder: 0.2}),
  // shrug versi presenter: telapak terbuka setinggi dada (versi lama terlalu rendah untuk setengah badan)
  shrug: mk({armR: ikArm(-1, -208, -212), armL: ikArm(1, 208, -212), palmR: 1, palmL: 1, shoulder: 1, headTilt: 7, headDY: 4}),
  hands_together_please: mk({armR: ikArm(-1, -9, -192), armL: ikArm(1, 9, -192), headTilt: -6, pitch: -0.08}),
  // kaca pembesar di tangan kiri, lensa di depan mata kanan-layar
  magnifier_look: mk({armL: ikArm(1, 104, -214), armR: REST_R, magnifier: 1, lean: 3, headTilt: 3, turn: 0.08}),
  // kedua lengan menyilang membentuk X di depan dada (menolak)
  arms_crossed_X: mk({armR: ikArm(-1, 96, -262), armL: ikArm(1, -96, -262), shoulder: 0.25, headTilt: -3}),
  // stop versi presenter: telapak terbuka tinggi menghadap kamera
  stop_hand: mk({armL: ikArm(1, 168, -312), armR: REST_R, palmL: 1, lean: -3, headTilt: -5}),
  hand_on_heart_sad: mk({armR: ikArm(-1, 34, -122, 0), armL: REST_L, palmR: 1, headTilt: 8, pitch: 0.16, shoulder: 0.3}),
  thumbs_down: mk({armL: ikArm(1, 158, -212), armR: REST_R, thumbL: 1, headTilt: 4, lean: 2}),
  // telunjuk di depan bibir
  shush_finger: mk({armL: ikArm(1, 8, -200), armR: REST_R, fingerUpL: 1, headTilt: -3, pitch: 0.05}),
  nodding_serious: mk({armR: ikArm(-1, -40, -96), armL: ikArm(1, 40, -96), nod: 1, headTilt: 0}),
  // reff: berdiri condong, kedua telapak menggebrak meja (siklus 'slam'), TANPA memukul orang
  slamming_desk_standing: mk({armR: ikArm(-1, -125, -100), armL: ikArm(1, 125, -100), palmR: 1, palmL: 1, lean: 8, pitch: 0.15, slam: 1, shoulder: 0.4}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video SEBELUM TIDUR: 21 pose BARU (props + furnitur di TidurProps.tsx) ---- */
const HAMMER_HIT = ikArm(-1, 150, -168);
Object.assign(POSES, {
  // duduk di tepi kasur, condong ke nakas (kanan layar), jari kiri menjepit tisu dari kotak — dibekukan scene di udara
  reaching_for_tissue_box: mk({pelvisY: 150, legR: {a: 22, b: -30}, legL: {a: 36, b: -44}, thighS: 0.45, lean: 12, armL: ikArm(1, 176, -72),
    armR: ikArm(-1, -116, -18), turn: 0.5, headTilt: 7, pitch: 0.22, shoulder: 0.2}),
  // TAMPAK ATAS: telentang di kasur, selimut sampai dagu, dua tangan memegang HP di bawah selimut (glow pink bocor)
  phone_under_blanket: mk({armR: ikArm(-1, -26, -126), armL: ikArm(1, 26, -126), faceGlow: 1, legR: {a: 3, b: 0}, legL: {a: 3, b: 0}, pitch: 0.12, tap: 0.4}),
  // setengah duduk bersandar headboard, kepala terkulai ke bantal, HP tertelungkup di dada, lengan kiri jatuh ke kasur
  slumped_on_bed_phone_on_chest: mk({pelvisY: 96, legR: {a: 14, b: -6}, legL: {a: 24, b: -10}, thighS: 0.42, shinS: 0.55, lean: -8, headTilt: 20, pitch: 0.28,
    headDY: 10, armR: ikArm(-1, 18, -74, 0), armL: {a: 34, b: 18}, shoulder: 0.1, doze: 0.3}),
  // duduk tegak di tepi kasur, tangan di lutut, kepala mengangguk jatuh pelan lalu tersentak (kelopak berat)
  eyelids_heavy: mk({pelvisY: 150, legR: {a: 28, b: -36}, legL: {a: 28, b: -36}, thighS: 0.45, armR: ikArm(-1, -70, -26), armL: ikArm(1, 70, -26), doze: 1, shoulder: 0.15}),
  // telentang (kepala ke kiri) tenggelam ke kasur empuk, lengan & kaki melorot lemas
  melting_into_mattress: mk({roll: -90, liftY: 150, armR: {a: 44, b: 12}, armL: {a: 10, b: -70}, legR: {a: 4, b: 0}, legL: {a: 0, b: 2}, headTilt: -8, pitch: -0.1, melt: 1}),
  // duduk di kasur, HP di tangan kanan (layar ke penonton), telunjuk kiri mengetuk toggle berulang
  sleep_toggle_tapping: mk({pelvisY: 150, legR: {a: 22, b: -34}, legL: {a: 36, b: -30}, thighS: 0.45, armR: ikArm(-1, -40, -72), armL: ikArm(1, 34, -112), pointL: 1,
    tap: 1, pitch: 0.32, headDY: 6, headTilt: -4, lean: 3}),
  // rebahan guling kiri<->kanan (depan<->punggung) gelisah, selimut kusut
  tossing_turning_in_bed: mk({roll: -90, liftY: 150, armR: {a: 22, b: -40}, armL: {a: 30, b: -90}, legR: {a: 10, b: -20}, legL: {a: 24, b: -50}, toss: 1}),
  // telentang, telunjuk kiri ke langit-langit menghitung (ketuk-ketuk), punggung tangan kanan di dahi
  counting_sheep_fail: mk({roll: -90, liftY: 150, armL: {a: 104, b: -14}, pointL: 1, tap: 0.6, armR: ikArm(-1, -34, -336), legR: {a: 6, b: -4}, legL: {a: 2, b: -2},
    headTilt: -4, pitch: -0.15}),
  // duduk bersila, HP disodorkan ke kamera dengan DUA tangan (layar menghadap penonton)
  holding_clean_phone_showing_profile: mk({pelvisY: 74, legR: {a: 78, b: -150}, legL: {a: 78, b: -150}, thighS: 0.62, shinS: 0.7,
    armR: ikArm(-1, -48, -84), armL: ikArm(1, 48, -84), pitch: -0.05, headTilt: -4}),
  // telapak kiri menangkup telinga, badan condong ke kanan, kepala miring mendengarkan
  cupping_ear_listening: mk({armL: ikArm(1, 112, -276), palmL: 1, armR: ikArm(-1, -44, -36), lean: 6, headTilt: 12, turn: 0.3, legR: {a: 6, b: -4}, legL: {a: 10, b: -6}}),
  // duduk di kursi kerja, dua jari memijat pelipis memutar, siku terbuka
  rubbing_temples_stressed: mk({pelvisY: 150, legR: {a: 30, b: -36}, legL: {a: 26, b: -40}, thighS: 0.45, armR: ikArm(-1, -94, -286), armL: ikArm(1, 94, -286),
    rub: 1, pitch: 0.2, headDY: 6, shoulder: 0.3}),
  // duduk TEGAK kaku di kursi kerja, tangan mencengkeram sandaran lengan, bahu naik, gemetar kecil
  sitting_up_wide_awake: mk({pelvisY: 156, legR: {a: 22, b: -28}, legL: {a: 22, b: -28}, thighS: 0.45, armR: ikArm(-1, -126, -44), armL: ikArm(1, 126, -44),
    shoulder: 0.6, torsoSY: 1.04, pitch: -0.12, tremble: 0.35, headDY: -6}),
  // lengan kiri terangkat melintang depan dada, menunduk ke jam tangan pintar
  checking_smartwatch: mk({armL: ikArm(1, -14, -126), armR: ikArm(-1, -62, -56), pitch: 0.5, headDY: 6, turn: 0.15, headTilt: 5, lean: 2}),
  // bahu berputar tegang, tangan kanan memijat bahu kiri, leher miring
  tense_shoulders_rolling: mk({armR: ikArm(-1, 60, -152, 0), armL: ikArm(1, 118, -40), headTilt: -12, rollSh: 1, pitch: 0.08}),
  // rebahan di sofa (kepala di sandaran lengan, kiri), lengan kanan terbuka di atas kepala, dada naik-turun besar
  exhale_relief_lying: mk({roll: -90, liftY: 124, armR: {a: 150, b: 24}, armL: {a: 20, b: -10}, legR: {a: 6, b: -4}, legL: {a: 30, b: -52}, bigBreath: 1,
    pitch: -0.15, headTilt: -6}),
  // berdiri menghadap papan (kanan layar): tangan kiri menahan paku, tangan kanan mengayun palu
  nail_hammering: mk({armL: ikArm(1, 168, -150), armR: ikArm(-1, -24, -330), turn: 0.55, lean: 4, hammer: 1, legR: {a: 12, b: -6}, legL: {a: 8, b: -4}, pitch: 0.05}),
  // duduk selonjor di kursi rotan balkon, HP di tangan kanan, jempol menggulir, wajah disinari layar
  sitting_on_balcony_chair_scrolling: mk({pelvisY: 132, legR: {a: 18, b: -6}, legL: {a: 30, b: -8}, thighS: 0.5, shinS: 0.85, lean: -5, armR: ikArm(-1, -14, -104),
    armL: ikArm(1, 92, -56), faceGlow: 1, scroll: 1, pitch: 0.3, headDY: 6, headTilt: -5}),
  // duduk membungkuk, HP dekat muka dipegang dua tangan, dua jempol mengetik cepat
  typing_search_fast: mk({pelvisY: 150, legR: {a: 28, b: -36}, legL: {a: 28, b: -36}, thighS: 0.45, armR: ikArm(-1, -22, -120), armL: ikArm(1, 22, -120), typeFast: 1,
    pitch: 0.36, headDY: 12, lean: 4, faceGlow: 1, shoulder: 0.35}),
  // condong maju, kepala mendekat ke HP, mata merah berurat, kantung mata
  red_eyes_staring: mk({pelvisY: 150, legR: {a: 28, b: -36}, legL: {a: 28, b: -36}, thighS: 0.45, armR: ikArm(-1, -22, -150), armL: ikArm(1, 22, -150), pitch: 0.18,
    headDY: 22, faceGlow: 1, shoulder: 0.4, torsoSY: 0.94, jitter: 0.15}),
  // ketiduran di kursi balkon: kepala terkulai ke belakang-samping, mulut terbuka, lengan lemas, HP di pangkuan
  dozing_off_in_chair: mk({pelvisY: 132, legR: {a: 24, b: -6}, legL: {a: 34, b: -10}, thighS: 0.5, shinS: 0.85, lean: -7, armR: {a: 22, b: 14}, armL: {a: 30, b: 6},
    pitch: -0.3, headTilt: 16, headDY: 8, doze: 0.4}),
  // duduk di meja, dua tangan memeluk gelas kopi, bahu turun, kepala maju, goyang lemas
  zombie_at_desk_with_coffee: mk({pelvisY: 150, legR: {a: 28, b: -36}, legL: {a: 28, b: -36}, thighS: 0.45, armR: ikArm(-1, -30, -100), armL: ikArm(1, 30, -100),
    shoulder: -0.3, pitch: 0.15, headDY: 18, lean: -2, torsoSY: 0.95, wobble: 0.25}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video PROMO STOP PMO: 10 pose BARU (props + furnitur di PromoProps.tsx) ---- */
Object.assign(POSES, {
  // jongkok di sudut kamar, tangan kiri mencabut charger dari stop kontak (kanan layar), tangan kanan memegang HP di dada
  unplugging_charger: mk({pelvisY: 112, legR: {a: 70, b: -128}, legL: {a: 58, b: -118}, thighS: 0.6, shinS: 0.95, lean: 10, turn: 0.45, pitch: 0.15,
    headTilt: 6, armL: ikArm(1, 190, -92), armR: ikArm(-1, -30, -112), tug: 1, shoulder: 0.15}),
  // condong ke nakas tinggi (kanan layar), dua tangan menutup tutup kotak pengunci berwaktu
  locking_phone_box: mk({lean: 8, turn: 0.45, armR: ikArm(-1, 140, -62, 0), armL: ikArm(1, 196, -78), pitch: 0.32, headDY: 6, shoulder: 0.2,
    legR: {a: 8, b: -4}, legL: {a: 12, b: -6}}),
  // berdiri di wastafel, dua telapak basah di pipi, kepala mendongak ke cermin
  washing_face_looking_up: mk({armR: ikArm(-1, -74, -222), armL: ikArm(1, 74, -222), palmR: 1, palmL: 1, pitch: -0.28, headDY: 4, shoulder: 0.2, lean: 2}),
  // menghadap kamera, dua lengan terentang lebar mendorong tirai ke kiri-kanan, dada membusung
  throwing_curtains_open: mk({armR: ikArm(-1, -205, -250), armL: ikArm(1, 205, -250), palmR: 1, palmL: 1, pitch: -0.12, torsoSY: 1.03,
    legR: {a: 10, b: -4}, legL: {a: 10, b: -4}}),
  // duduk di meja belajar, tangan kanan menulis pensil, tangan kiri menahan halaman, menunduk
  writing_in_notebook: mk({pelvisY: 150, legR: {a: 26, b: -34}, legL: {a: 26, b: -34}, thighS: 0.45, armR: ikArm(-1, -36, -42), armL: ikArm(1, 74, -36),
    pitch: 0.42, headDY: 10, scribble: 1, lean: 2}),
  // berdiri di samping meja (laptop kanan layar): tangan kiri membuka layar, tangan kanan terbuka "taraa" ke arah laptop
  opening_laptop_reveal: mk({turn: 0.4, armL: ikArm(1, 170, -64), armR: ikArm(-1, 62, -150, 0), palmR: 1, headTilt: 5, pitch: 0.12, lean: 3,
    legR: {a: 10, b: -6}, legL: {a: 6, b: -4}}),
  // HP lanskap dipegang dua tangan, jempol kanan menekan SKIP
  tapping_skip: mk({armR: ikArm(-1, -80, -150), armL: ikArm(1, 80, -150), pitch: 0.3, headDY: 6, faceGlow: 0.5, tapR: 1, headTilt: -4}),
  // HP vertikal di tangan kiri setinggi dada, telunjuk kanan menggulir layar
  holding_phone_scrolling_product: mk({armL: ikArm(1, 78, -80), armR: ikArm(-1, 52, -124, 0), pointR: 1, swipe: 1, pitch: 0.34, headDY: 6, faceGlow: 0.4,
    headTilt: 4, legR: {a: 6, b: -2}, legL: {a: 10, b: -6}}),
  // satu lengan menjulur menyodorkan HP ke kamera, tangan lain di pinggang
  showing_phone_to_camera: mk({armL: ikArm(1, 128, -196), armR: ikArm(-1, -96, -44), pitch: -0.05, headTilt: -6, lean: -3, shoulder: 0.1,
    legR: {a: 12, b: -6}, legL: {a: 8, b: -4}}),
  // HP di tangan kiri dekat wajah, telunjuk kanan mengetuk layar, kepala miring tersenyum
  tapping_bio_link: mk({armL: ikArm(1, 136, -226), armR: ikArm(-1, 92, -240, 0), pointR: 1, tapR: 1, headTilt: 10, turn: 0.2, pitch: 0.08}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video SUAMI EMOSIAN: 23 pose BARU (props & furnitur di EmosiProps.tsx) ----
 * Pose = posisi AKHIR aksi; untuk pose ber-`fling`, propK 0..0,4 = ancang-ancang (WIND), 0,4..0,55 = ayunan cepat, >0,55 = posisi akhir. */
const SIT = {pelvisY: 150, legR: {a: 28, b: -36}, legL: {a: 28, b: -36}, thighS: 0.45};
export const EM_WIND: Record<string, {R?: Limb; L?: Limb}> = {
  throwing_remote_at_sofa: {R: ikArm(-1, -40, -330)},
  slamming_car_door: {L: ikArm(1, 112, -214)},
  throwing_plastic_chair_to_floor: {R: ikArm(-1, -80, -330), L: ikArm(1, 70, -330)},
  pulling_hand_away_on_bed: {R: ikArm(-1, -6, -150, 0)},
  ripping_recovery_form: {R: ikArm(-1, -16, -186), L: ikArm(1, 16, -186)},
  snapping_laptop_shut: {R: ikArm(-1, -46, -186), L: ikArm(1, 46, -186)},
};
Object.assign(POSES, {
  // lempar remote TV ke sofa (kiri layar): lengan kanan lepas lurus ke depan-kiri, badan condong kiri, teriak
  throwing_remote_at_sofa: mk({armR: ikArm(-1, -200, -150), armL: ikArm(1, 96, -60), lean: -7, turn: -0.45, headTilt: -6, legR: {a: 18, b: -10}, legL: {a: 8, b: -4}, fling: 1, yell: 1, shoulder: 0.3}),
  // banting pintu mobil (kanan layar): telapak kiri mendorong daun pintu, kaki kiri melangkah, badan ikut condong
  slamming_car_door: mk({armL: ikArm(1, 204, -150), palmL: 1, armR: ikArm(-1, -104, -58), lean: 8, turn: 0.5, legL: {a: 20, b: -12}, legR: {a: 6, b: -2}, fling: 1, shoulder: 0.35}),
  // jongkok membungkuk di pojok, HP 18+ di dua tangan dekat dada, muka kena glow pink
  hunched_in_dark_corner_phone: mk({pelvisY: 120, legR: {a: 50, b: -96}, legL: {a: 50, b: -96}, thighS: 0.72, shinS: 0.88, lean: 3, pitch: 0.42, headDY: 10, shoulder: 0.45,
    torsoSY: 0.94, armR: ikArm(-1, -30, -104), armL: ikArm(1, 30, -104), faceGlow: 1, scroll: 0.6}),
  // duduk di kursi makan menyamping ke kanan, lengan di meja, jari kiri mengetuk-ngetuk tak sabar, wajah berpaling
  sitting_across_silent: mk({...SIT, turn: 0.32, armR: ikArm(-1, 44, -98, 0), armL: ikArm(1, 150, -96), drum: 1, pitch: 0.08, headTilt: -3}),
  // tersesat: HP peta di tangan kiri setinggi wajah, tangan kanan terbuka bingung, kepala miring
  lost_with_gps_phone: mk({armL: ikArm(1, 120, -214), armR: ikArm(-1, -150, -150), palmR: 1, pitch: 0.02, headTilt: 8, turn: 0.25, lean: 2}),
  // gulungan daftar alasan menjuntai dari tangan kiri yang terangkat, telunjuk kanan menyilang menunjuk daftar
  pointing_at_long_excuse_list: mk({armL: ikArm(1, 170, -250), armR: ikArm(-1, 96, -196, 0), pointR: 1, tapR: 0.6, turn: 0.3, headTilt: -5, lean: 2}),
  // berdiri mendadak dari kursi, condong ke depan, dua kepalan di samping, teriak
  standing_up_yelling: mk({lean: 7, turn: 0.28, armR: ikArm(-1, -124, -48), armL: ikArm(1, 130, -56), shoulder: 0.55, tremble: 0.4, yell: 1, pitch: -0.05, legL: {a: 14, b: -8}}),
  // angkat kursi plastik ke atas kepala lalu banting ke lantai (kiri layar, jauh dari istri)
  throwing_plastic_chair_to_floor: mk({armR: ikArm(-1, -192, -78), armL: ikArm(1, -76, -110, 0), lean: -10, pitch: 0.2, turn: -0.4, fling: 1, legR: {a: 22, b: -14}, legL: {a: 6, b: -2}, shoulder: 0.3}),
  // duduk di tepi kasur, tangan lemas di lutut, tatapan kosong lurus
  staring_blank_at_album: mk({...SIT, armR: ikArm(-1, -62, -30), armL: ikArm(1, 62, -30), pitch: 0.04, shoulder: 0.2}),
  // duduk di kasur, tangan kanan pelan melepas tangan istri dari dada lalu mendorongnya menjauh
  pulling_hand_away_on_bed: mk({...SIT, armR: ikArm(-1, -168, -124), armL: ikArm(1, 70, -30), lean: -5, turn: -0.3, fling: 1, headTilt: -4}),
  // mengarahkan remote AC ke atas-kanan, jempol menekan berulang
  setting_ac_remote_cold: mk({armL: ikArm(1, 150, -284), tap: 1, armR: ikArm(-1, -52, -58), pitch: -0.26, headTilt: -6, turn: 0.3}),
  // rebahan, dua tangan menarik selimut menutup kepala (selimut naik mengikuti propK)
  pulling_blanket_over_head: mk({roll: -90, liftY: 40, armR: ikArm(-1, -30, -300), armL: ikArm(1, 30, -300), legR: {a: 3, b: 0}, legL: {a: 3, b: 0}, tug: 0.5, pitch: 0.1}),
  // duduk di tepi kasur menyamping ke kanan (membelakangi istri di kiri), scroll HP dua tangan, bahu membungkuk
  scrolling_back_turned_on_bed: mk({...SIT, turn: 0.62, pitch: 0.3, headDY: 6, shoulder: 0.3, armR: ikArm(-1, 60, -112, 0), armL: ikArm(1, 100, -108), scroll: 1, faceGlow: 0.8}),
  // nongol dari celah pintu (daun pintu menutupi sisi kanan layar), tangan kiri mencengkeram tepi pintu, membentak ke istri di kiri
  shouting_through_door_gap: mk({lean: -6, turn: -0.4, armL: ikArm(1, 130, -262), armR: ikArm(-1, -70, -40), yell: 1, headTilt: -7, shoulder: 0.3}),
  // merobek formulir: dua tangan menarik kertas ke kiri-kanan (WIND = kertas utuh di tengah)
  ripping_recovery_form: mk({armR: ikArm(-1, -112, -178), armL: ikArm(1, 112, -178), fling: 1, pitch: 0.1, shoulder: 0.3, lean: -1}),
  // menekan tombol MULAI PEMULIHAN di laptop (meja kanan) dengan telunjuk kanan, tangan kiri bertumpu
  pressing_start_recovery_on_laptop: mk({lean: 5, turn: 0.35, armR: ikArm(-1, 112, -108, 0), pointR: 1, tapR: 1, armL: ikArm(1, 172, -88), pitch: 0.3, headDY: 4}),
  // topeng senyum menutup wajah, tangan kiri melambai manis, tangan kanan menyembunyikan HP 18+ di balik punggung
  smiling_mask_hiding_phone_behind_back: mk({hideR: 1, armR: ikArm(-1, -112, -22), armL: ikArm(1, 150, -232), palmL: 1, waveL: 1, headTilt: 6, turn: 0.15}),
  // duduk, laptop di pangkuan, dua tangan membanting tutup laptop (WIND = tangan di tepi atas layar terbuka)
  snapping_laptop_shut: mk({...SIT, armR: ikArm(-1, -50, -44), armL: ikArm(1, 50, -44), fling: 1, pitch: 0.22, lean: 3, shoulder: 0.35, palmR: 1, palmL: 1}),
  // menyodorkan buket bunga ke istri (kanan layar) sambil tersenyum manis, tangan kanan menyembunyikan HP
  offering_flowers_hiding_phone: mk({armL: ikArm(1, 172, -190), hideR: 1, armR: ikArm(-1, -112, -22), lean: 4, turn: 0.3, headTilt: 6}),
  // telunjuk kanan mengetuk pelipis sendiri, telunjuk kiri menunjuk istri (kanan layar)
  tapping_own_temple_gaslight: mk({armR: ikArm(-1, -70, -302, 0), pointR: 1, tapR: 1, armL: ikArm(1, 204, -182), pointL: 1, headTilt: -6, turn: 0.25, lean: 2}),
  // menyodorkan HP 18+ ke istri (kanan) dengan tangan kiri, telunjuk kanan mengetuk-ngetuk layar, condong memaksa
  pushing_phone_to_wife_insisting: mk({armL: ikArm(1, 192, -204), armR: ikArm(-1, 132, -200, 0), pointR: 1, tapR: 1, lean: 6, turn: 0.4, pitch: 0.05}),
  // membeku di ambang pintu: dua telapak terangkat setinggi bahu, bahu naik, gemetar
  frozen_caught_in_doorway: mk({armR: ikArm(-1, -124, -232), armL: ikArm(1, 124, -232), palmR: 1, palmL: 1, shoulder: 0.6, tremble: 0.5, pitch: -0.05, torsoSY: 1.02}),
  // menunjuk balik ke istri (kanan) dengan telunjuk kiri, tangan kanan berkacak pinggang
  pointing_back_accusing: mk({armL: ikArm(1, 212, -212), pointL: 1, armR: ikArm(-1, -80, -30), lean: -4, turn: 0.3, headTilt: -4, shoulder: 0.2}),
  // menatap dingin dari atas: dua tangan masuk saku celana training, dagu naik, bahu santai, berat badan di satu kaki
  cold_stare_hands_in_pockets: mk({armR: ikArm(-1, -78, -6), armL: ikArm(1, 78, -6), pitch: -0.12, headTilt: -3, turn: 0.22, lean: -2, legR: {a: 8, b: -4}, legL: {a: 2, b: -1}}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video 30 HARI V3: 32 pose BARU (props & furnitur di ThirtyProps.tsx) ----
 * Pose = posisi AKHIR aksi; pose ber-`fling`: propK 0..0,4 = ancang-ancang (TH_WIND), 0,4..0,55 = ayunan, >0,55 = posisi akhir. */
const SIT30 = {pelvisY: 150, legR: {a: 28, b: -36}, legL: {a: 28, b: -36}, thighS: 0.45};
const LIE30 = {roll: -90, liftY: -150, legR: {a: 4, b: -2}, legL: {a: 4, b: -2}};
export const WATCH_L = ikArm(1, 20, -176, 0);
export const TH_WIND: Record<string, {R?: Limb; L?: Limb}> = {
  tossing_tissue_box_in_bin: {R: ikArm(-1, -34, -110), L: ikArm(1, 34, -110)},
  stuffing_phone_in_wardrobe: {R: ikArm(-1, -40, -100), L: ikArm(1, 70, -100)},
  pressing_big_choice_button: {L: ikArm(1, 70, -318)},
};
Object.assign(POSES, {
  // wajah menempel ke toples otak menyala di meja (kanan), telunjuk kanan mengetuk kaca
  staring_at_brain_jar: mk({pelvisY: 212, lean: 9, turn: 0.55, pitch: 0.06, headTilt: 9, armR: ikArm(-1, 118, -150, 0), pointR: 1, tapR: 1, armL: ikArm(1, 150, -40), legL: {a: 10, b: -8}}),
  // lempar kotak tisu ala tembakan basket ke tong sampah (kanan): WIND = kotak di dada, lutut menekuk
  tossing_tissue_box_in_bin: mk({armR: ikArm(-1, 70, -312), armL: ikArm(1, 150, -296), palmR: 1, palmL: 1, fling: 1, turn: 0.45, lean: 4, pitch: -0.18, torsoSY: 1.03, legL: {a: 12, b: -6}}),
  // HP di tangan kiri, telunjuk kanan mengetuk tombol hapus
  tapping_uninstall: mk({armL: ikArm(1, 62, -128), armR: ikArm(-1, 40, -140, 0), pointR: 1, tapR: 1, pitch: 0.34, headDY: 6, headTilt: 4, faceGlow: 0.6}),
  // menulis "0/30" di whiteboard mini (kiri) dengan spidol tangan kanan
  writing_on_mini_whiteboard: mk({armR: ikArm(-1, -206, -268), scribble: 1, armL: ikArm(1, 70, -36), turn: -0.5, lean: -4, pitch: -0.05, headTilt: -5}),
  // rebahan gerah, kaki menendang selimut lepas, tangan mengipas
  kicking_off_blanket_sweaty: mk({...LIE30, kick: 1, armR: ikArm(-1, -40, -296), armL: ikArm(1, 150, -150), tremble: 0.4, pitch: 0.05}),
  // memegang clipboard cek tubuh, membaca serius
  reading_body_checklist: mk({armR: ikArm(-1, -58, -112), armL: ikArm(1, 58, -112), pitch: 0.3, headDY: 6, headTilt: -3}),
  // berjalan pelan menunduk mengikuti jejak aus di lantai
  following_worn_footpath: mk({walk: 1, pitch: 0.38, headDY: 8, lean: 4, shoulder: 0.2}),
  // rebahan telentang, dua tangan di belakang kepala, satu lutut naik
  lying_watching_ceiling_fan: mk({...LIE30, armR: ikArm(-1, -40, -300), armL: ikArm(1, 40, -300), legL: {a: 34, b: -70}, pitch: -0.2}),
  // duduk di lantai memeluk lutut, kepala bertumpu, berayun pelan
  sitting_alone_under_bulb: mk({pelvisY: 44, torsoSY: 0.92, legR: {a: 150, b: -158}, legL: {a: 150, b: -158}, thighS: 0.55, shinS: 0.9,
    armR: ikArm(-1, -30, -86), armL: ikArm(1, 30, -86), pitch: 0.3, headDY: 10, wobble: 0.4}),
  // merangkak cepat ke kanan (badan miring, tangan & lutut di lantai)
  crawling_to_charging_phone: mk({roll: 66, liftY: -20, pelvisY: 180, armR: ikArm(-1, 130, -60, 0), armL: ikArm(1, 190, -96), legR: {a: -60, b: -70}, legL: {a: 70, b: -80},
    crawl: 1, pitch: -0.3, headTilt: -40}),
  // menjejalkan HP ke lemari (kanan) dengan dua tangan, badan condong
  stuffing_phone_in_wardrobe: mk({armR: ikArm(-1, 120, -170, 0), armL: ikArm(1, 200, -160), palmR: 1, palmL: 1, fling: 1, lean: 10, turn: 0.55, legL: {a: 16, b: -8}, shoulder: 0.3}),
  // punggung menahan lemari bergetar (kanan), lengan merentang memegang pintu, kaki gemetar
  leaning_on_shaking_wardrobe: mk({lean: 7, turn: -0.3, armR: ikArm(-1, -190, -168), armL: ikArm(1, 170, -250), palmR: 1, palmL: 1, tremble: 0.7, jitter: 0.8, kick: 0.25, shoulder: 0.4}),
  // dribel bola dengan tangan kanan, lutut menekuk, siap bergerak
  dribbling_basketball: mk({pelvisY: 204, lean: 3, armR: ikArm(-1, -112, -8), armL: ikArm(1, 120, -110), dribble: 1, pitch: 0.12, legR: {a: 14, b: -14}, legL: {a: 14, b: -14}}),
  // tablet di tangan kiri, stabilo kanan menggaris teks
  reading_tablet_highlighting: mk({armL: ikArm(1, 70, -112), armR: ikArm(-1, 30, -126, 0), swipe: 1, pitch: 0.3, headDY: 6, headTilt: 5}),
  // melayang dunk: tangan kiri membawa bola ke ring (kanan atas), kaki terlipat
  jumping_dunk: mk({hop: 1, armL: ikArm(1, 120, -318), armR: ikArm(-1, -130, -236), palmR: 1, legR: {a: 18, b: -64}, legL: {a: 26, b: -90}, lean: 6, turn: 0.4, pitch: -0.2}),
  // mendarat santai: lutut menekuk, lengan membuka seimbang
  landing_casual: mk({pelvisY: 186, torsoSY: 0.98, armR: ikArm(-1, -206, -96), armL: ikArm(1, 206, -96), palmR: 1, palmL: 1, legR: {a: 22, b: -30}, legL: {a: 22, b: -30}, pitch: 0.05}),
  // merosot di kursi laundry, kepala menengadah, tangan lunglai
  slumped_on_laundry_chair: mk({pelvisY: 150, legR: {a: 38, b: -16}, legL: {a: 30, b: -12}, thighS: 0.5, lean: -4, pitch: -0.12, headTilt: 10, torsoSY: 0.94,
    armR: ikArm(-1, -118, 10), armL: ikArm(1, 118, 10), melt: 1, shoulder: -0.2}),
  // membungkuk, tangan di lutut, menatap jendela mesin cuci (kanan)
  staring_at_washer_window: mk({pelvisY: 186, lean: 13, turn: 0.55, pitch: 0.12, armR: ikArm(-1, 0, 6), armL: ikArm(1, 92, 4), legR: {a: 16, b: -24}, legL: {a: 18, b: -26}}),
  // mondar-mandir, berkala melirik jam tangan
  pacing_between_washers: mk({walk: 1, watch: 1, pitch: 0.06}),
  // memegang kartu menyala PMO SAVIOR di depan dada, bangga
  holding_glowing_card_spotlight: mk({armR: ikArm(-1, -72, -96), armL: ikArm(1, 72, -96), pitch: -0.06, headTilt: -3, shoulder: -0.2}),
  // menancapkan kabel ke panel (kanan) dengan tangan kiri, tangan kanan pegang gulungan kabel
  replugging_patch_cables: mk({armL: ikArm(1, 206, -206), tug: 1, armR: ikArm(-1, -70, -120), turn: 0.45, lean: 5, pitch: 0.04}),
  // menyiram tanaman dengan gembor (tangan kiri), tenang
  watering_plants: mk({armL: ikArm(1, 150, -110), armR: ikArm(-1, 60, -110, 0), turn: 0.4, lean: 3, pitch: 0.15, headTilt: 4}),
  // menaruh pot di atas HP tertelungkup di meja (kanan)
  flipping_phone_under_pot: mk({lean: 12, turn: 0.5, armR: ikArm(-1, 60, -40, 0), armL: ikArm(1, 170, -60), pitch: 0.25, legL: {a: 14, b: -8}}),
  // menepuk tombol besar (kanan) dengan telapak kanan dari atas
  pressing_big_choice_button: mk({armL: ikArm(1, 172, -56), palmL: 1, armR: ikArm(-1, -90, -40), lean: 8, turn: 0.45, fling: 1, pitch: 0.18}),
  // berjinjit menaruh balok di puncak menara (kanan)
  stacking_tall_block_tower: mk({pelvisY: 242, torsoSY: 1.03, armR: ikArm(-1, 60, -318, 0), armL: ikArm(1, 150, -306), turn: 0.4, pitch: -0.26, lean: 4}),
  // melangkah keluar, dada membusung, lengan membuka
  stepping_out_of_cage: mk({armR: ikArm(-1, -200, -262), armL: ikArm(1, 200, -262), palmR: 1, palmL: 1, legR: {a: 6, b: -2}, legL: {a: 26, b: -30}, lean: 3, pitch: -0.16, shoulder: -0.3}),
  // menunjuk lantai memberi perintah "duduk", tangan kanan di pinggang
  commanding_dog_sit: mk({armL: ikArm(1, 190, -44), pointL: 1, armR: ikArm(-1, -80, -40), lean: 4, turn: 0.35, pitch: 0.16}),
  // menarik tali bendera bergantian (tali di kanan)
  raising_flag: mk({armR: ikArm(-1, 80, -290, 0), armL: ikArm(1, 120, -232), pull: 1, turn: 0.45, pitch: -0.2, lean: -2}),
  // jalan santai bertelanjang kaki di pasir basah
  walking_barefoot_sand: mk({walk: 1, pitch: 0.02, headTilt: -3}),
  // berlari melewati bendera kecil tanpa berhenti
  passing_small_flag_running: mk({run: 1, lean: 6}),
  // duduk di kayak, mendayung kiri-kanan
  paddling_kayak: mk({pelvisY: 110, legR: {a: 80, b: -20}, legL: {a: 80, b: -20}, thighS: 0.6, armR: ikArm(-1, -96, -150), armL: ikArm(1, 96, -164), paddle: 1, pitch: 0.04}),
  // menarik sprei dari kasur (kanan) dengan tenang
  stripping_bedsheet_calm: mk({armR: ikArm(-1, -40, -150), armL: ikArm(1, 50, -170), lean: -6, turn: 0.3, pitch: 0.08, legR: {a: 14, b: -8}}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video KORTISOL & MAGNESIUM: 21 pose BARU (props/furnitur di KortisolProps.tsx). Koordinat tangan ikArm = frame torso
 * (pinggul 0,0; bahu +-66,-156; kepala 0,-296; mulut -240). Pose ber-`kdrive`: lengan dari KT_START (propK 0) ke pose (propK 1). */
const SIT_K = {pelvisY: 150, legR: {a: 26, b: -30}, legL: {a: 26, b: -30}, thighS: 0.45};
const BED_K = {pelvisY: 168, legR: {a: 30, b: -40}, legL: {a: 24, b: -34}, thighS: 0.42};
export const KT_START: Record<string, {R: Limb; L: Limb}> = {
  pulling_big_lever_down: {R: ikArm(-1, 110, -322, 0), L: ikArm(1, 150, -322)},
  opening_pantry_glowing: {R: ikArm(-1, 150, -200, 0), L: ikArm(1, 186, -200)},
  cracking_chocolate_bar: {R: ikArm(-1, -12, -148, 0), L: ikArm(1, 12, -148, 0)},
};
const PUNCH_GUARD_L = ikArm(1, 46, -222, 0), COIN_CUP_R = ikArm(-1, 44, -118, 0), EAT_MOUTH_R = ikArm(-1, -4, -246, 0);
Object.assign(POSES, {
  // sikat gigi di depan cermin (kiri layar): sikat di tangan kanan menggosok cepat, gelas kumur di tangan kiri
  brushing_teeth_day_night_montage: mk({turn: -0.3, armR: ikArm(-1, -14, -238, 0), armL: ikArm(1, 56, -120), brush: 1, headTilt: -2}),
  // duduk di kursi kerja, colok earphone ke HP diam-diam, berkala melirik pintu (kanan)
  plugging_earphones_sneaky: mk({...SIT_K, armL: ikArm(1, 36, -118), armR: ikArm(-1, 14, -104, 0), tug: 0.4, glance: 1, pitch: 0.2, lean: 3}),
  // duduk di kasur, laptop di pangkuan, telunjuk kanan menekan tombol kecerahan berulang
  laptop_on_lap_dimming_screen: mk({...BED_K, armL: ikArm(1, 96, -34), armR: ikArm(-1, 8, -40, 0), pointR: 1, tapR: 1, pitch: 0.34, headDY: 6, faceGlow: 0.4}),
  // duduk di kasur (laptop tetap di pangkuan), tangan kanan mencengkeram tengkuk, bahu naik, gemetar
  clutching_neck_tense: mk({...BED_K, armR: ikArm(-1, -56, -206), armL: ikArm(1, 96, -34), shoulder: 0.55, tremble: 0.35, pitch: 0.08, headTilt: 6}),
  // kuda-kuda tinju menghadap kanan, jab kiri berulang ke bantalan mesin tinju arcade
  punching_arcade_bag: mk({turn: 0.45, lean: 6, armL: ikArm(1, 226, -176), armR: ikArm(-1, -6, -224, 0), punch: 1, legR: {a: 18, b: -16}, legL: {a: 22, b: -22}, pelvisY: 216, pitch: 0.04}),
  // main mesin capit (kanan): tangan kiri menekan tombol besar, tangan kanan menekan tombol arah, menatap ke kaca
  playing_claw_machine: mk({turn: 0.5, lean: 7, armL: ikArm(1, 176, -74), armR: ikArm(-1, 96, -70, 0), tapR: 1, palmL: 1, pitch: -0.1, headTilt: 3}),
  // memegang bola hadiah yang mengempis, kepala tertunduk kecewa
  holding_deflated_prize: mk({armR: ikArm(-1, -36, -104), armL: ikArm(1, 36, -104), pitch: 0.38, headDY: 8, shoulder: -0.15, torsoSY: 0.97, headTilt: -4}),
  // masukin koin berulang ke slot (kanan): cangkir token di tangan kiri, tangan kanan bolak-balik cangkir -> slot
  feeding_coins_repeatedly: mk({turn: 0.5, lean: 5, armR: ikArm(-1, 150, -158, 0), armL: ikArm(1, 54, -110), coin: 1, pitch: 0.06}),
  // menarik tuas besar (kanan) ke bawah dengan dua tangan, kaki menahan
  pulling_big_lever_down: mk({turn: 0.4, lean: 6, armR: ikArm(-1, 120, -150, 0), armL: ikArm(1, 160, -150), kdrive: 1, legR: {a: 18, b: -14}, legL: {a: 6, b: -4}, pelvisY: 214, pitch: 0.1}),
  // membuka 2 pintu lemari dapur (kanan) yang isinya menyala
  opening_pantry_glowing: mk({turn: 0.45, lean: 5, pitch: -0.05, armR: ikArm(-1, 60, -214, 0), armL: ikArm(1, 236, -196), kdrive: 1, palmL: 1}),
  // mematahkan batang cokelat di depan dada
  cracking_chocolate_bar: mk({pitch: 0.22, headDY: 4, armR: ikArm(-1, -86, -164), armL: ikArm(1, 86, -164), kdrive: 1}),
  // mencuci ikat bayam di wastafel (kanan), dikibas pelan
  washing_spinach: mk({turn: 0.5, lean: 9, pitch: 0.24, armR: ikArm(-1, 118, -70, 0), armL: ikArm(1, 176, -82), swish: 1, legL: {a: 10, b: -6}}),
  // santai, mangkuk almond di tangan kiri, tangan kanan berkala menyuap + mengunyah
  eating_almonds_relaxed: mk({lean: -3, armL: ikArm(1, 72, -78), armR: ikArm(-1, 24, -96, 0), chew: 1, headTilt: 4, legR: {a: -8, b: -4}, legL: {a: 12, b: -2}, pitch: -0.04}),
  // duduk di jok belakang taksi, HP penuh notifikasi di tangan kiri, telapak kanan di dahi
  sitting_in_taxi_backseat_stressed: mk({...SIT_K, armL: ikArm(1, 48, -108), armR: ikArm(-1, -40, -300, 0), palmR: 1, pitch: 0.18, shoulder: 0.35, tremble: 0.2}),
  // duduk, HP diangkat dua tangan, jempol mengetuk peta navigasi
  checking_navigation_phone: mk({...SIT_K, armR: ikArm(-1, -22, -104), armL: ikArm(1, 22, -104), tapR: 1, pitch: 0.3, headDY: 6, faceGlow: 0.45}),
  // duduk, kepalan di paha, gemetar menahan tekanan (katup presto di kepala)
  venting_steam_from_head: mk({...SIT_K, armR: ikArm(-1, -70, -36), armL: ikArm(1, 70, -36), tremble: 0.8, jitter: 0.5, shoulder: 0.5, pitch: -0.04}),
  // menyelip miring lewat lubang pagar kawat: badan menyamping, tangan menyibak kawat atas & bawah
  squeezing_through_fence_gap: mk({pelvisY: 176, turn: 0.75, lean: 16, pitch: 0.12, torsoSY: 0.95, armR: ikArm(-1, -70, -350, 0), armL: ikArm(1, 200, -118), palmR: 1, palmL: 1,
    legR: {a: -6, b: -40}, legL: {a: 46, b: -70}}),
  // duduk di bangku taman, tangan mencengkeram tepi bangku, kaki kanan goyang cepat
  sitting_park_bench_bouncing_leg: mk({...SIT_K, armR: ikArm(-1, -100, -14), armL: ikArm(1, 100, -14), legBounce: 1, pitch: 0.06, shoulder: 0.25}),
  // duduk, gigit kuku tangan kanan, pergelangan kiri diangkat melihat jam tangan 23.59
  biting_nails_checking_watch: mk({...SIT_K, armR: ikArm(-1, -6, -236, 0), nibble: 1, armL: ikArm(1, 30, -196, 0), legBounce: 0.6, pitch: 0.16, headTilt: 5}),
  // berhenti jogging, tangan di pinggang, napas besar, menengadah membaca papan info
  stopping_jog_reading_signboard: mk({armR: ikArm(-1, -102, -36), armL: ikArm(1, 102, -36), pitch: -0.3, headTilt: 5, bigBreath: 0.7, legR: {a: 10, b: -4}, legL: {a: 10, b: -4}, turn: 0.2}),
  // berlari, lengan kiri terangkat memegang tali balon KORTISOL lalu melepasnya
  running_into_sunrise_releasing_balloon: mk({run: 1, lean: 8, armL: ikArm(1, 120, -326), holdUpL: 1}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video CALON SUAMI PECANDU PMO: 21 pose BARU (props/furnitur di CalonProps.tsx). ikArm = frame torso (pinggul 0,0; bahu +-66,-156;
 * kepala 0,-296). Rebahan: roll memutar seluruh badan di pinggul (roll -90 = kepala ke kiri layar). */
const SIT_C = {pelvisY: 150, legR: {a: 26, b: -30}, legL: {a: 26, b: -30}, thighS: 0.45};
const SIT_BED = {pelvisY: 158, legR: {a: 30, b: -40}, legL: {a: 24, b: -34}, thighS: 0.42};
export const POUND_UP_R = ikArm(-1, 40, -330, 0);
Object.assign(POSES, {
  // berdiri membungkuk sopan menghadap kanan, dua tangan menyodorkan nampan seserahan
  handing_over_seserahan: mk({turn: 0.38, lean: 9, pitch: 0.16, armR: ikArm(-1, 104, -146, 0), armL: ikArm(1, 196, -150), bowBob: 1, legR: {a: 8, b: -4}, legL: {a: 6, b: -4}}),
  // duduk tegak di kursi tamu, dua telapak di lutut, angguk sopan
  sitting_proper_at_lamaran: mk({...SIT_C, armR: ikArm(-1, -62, -14), armL: ikArm(1, 62, -14), pitch: 0.04, headTilt: -2, bowBob: 0.35}),
  // duduk tegak, HP di saku kanan bergetar: tangan kanan kedut ke saku, berkala melirik ke bawah
  phone_vibrating_in_pocket: mk({...SIT_C, armR: ikArm(-1, -88, 4), armL: ikArm(1, 62, -14), vib: 1, peekDown: 1, shoulder: 0.15}),
  // rebahan bersandar bantal (badan miring 60 derajat ke kiri), kaki lurus ke kanan, HP di tangan kiri dekat muka, tangan kanan di belakang kepala
  lying_in_bed_scrolling_one_hand: mk({roll: -58, liftY: -10, pelvisY: 150, legR: {a: -32, b: 0}, legL: {a: 32, b: 0}, armR: ikArm(-1, -46, -372, 0),
    armL: ikArm(1, 136, -306), thumbFlick: 1, faceGlow: 1, headTilt: 8, pitch: 0.1}),
  // rebahan miring MEMBELAKANGI kamera, lutut ditekuk, bahu naik-turun mendengus
  turning_away_on_bed_sulking: mk({roll: -90, liftY: -34, pelvisY: 150, back: 1, legR: {a: 10, b: 0}, legL: {a: -4, b: 0}, armR: ikArm(-1, 30, -150, 0), armL: ikArm(1, -20, -140, 0), huff: 1}),
  // rebahan telentang, kaki menendang ke atas bergantian, kepalan memukul kasur
  kicking_blanket_angry: mk({roll: -90, liftY: -34, pelvisY: 150, legR: {a: 8, b: 0}, legL: {a: -8, b: 0}, armR: ikArm(-1, -150, -60), armL: ikArm(1, 150, -60), flail: 1, headTilt: 6}),
  // jinjit mengendap ke kanan, badan merunduk, HP (nyala kuning) didekap di dada, sesekali noleh ke belakang
  sneaking_to_bathroom_with_phone: mk({pelvisY: 196, turn: 0.45, lean: 13, pitch: 0.12, armR: ikArm(-1, 34, -176, 0), armL: ikArm(1, 70, -168, 0), sneak: 1,
    legR: {a: 22, b: -34}, legL: {a: 14, b: -30}}),
  // tersentak mundur dari cermin (kanan): badan condong ke kiri, dua telapak terangkat di depan dada
  flinching_from_mirror: mk({lean: -11, turn: 0.4, armR: ikArm(-1, -20, -236, 0), armL: ikArm(1, 70, -250, 0), palmR: 1, palmL: 1, recoil: 1, legR: {a: 16, b: -6}, legL: {a: 2, b: -2}}),
  // dua tangan terangkat setinggi kepala, telapak terbuka goyang kiri-kanan ("gue nggak apa-apa")
  denying_with_both_hands_up: mk({armR: ikArm(-1, -164, -318), armL: ikArm(1, 164, -318), palmR: 1, palmL: 1, wavePalms: 1, shoulder: 0.25, headTilt: 4}),
  // duduk di meja makan: kepalan kanan naik lalu menggebrak meja (propK), tangan kiri di meja
  fist_on_dining_table: mk({...SIT_C, lean: 7, turn: 0.3, pitch: 0.08, armR: ikArm(-1, 104, -100, 0), armL: ikArm(1, 150, -104), pound: 1, shoulder: 0.3}),
  // duduk condong melotot ke istri (kanan) di atas piring, dua tangan mencengkeram tepi meja
  glaring_at_wife_over_plate: mk({...SIT_C, lean: 10, turn: 0.42, pitch: 0.22, headDY: 6, armR: ikArm(-1, 70, -102, 0), armL: ikArm(1, 150, -104), glare: 1, shoulder: 0.35}),
  // duduk di lantai pojok kamar mandi, lutut ditekuk ke atas, HP di depan muka (dua tangan), punggung membungkuk
  sitting_alone_in_bathroom_corner_phone: mk({pelvisY: 46, torsoSY: 0.93, legR: {a: 158, b: -146}, legL: {a: 158, b: -146}, thighS: 0.82, shinS: 0.9,
    armR: ikArm(-1, -22, -132, 0), armL: ikArm(1, 22, -132, 0), pitch: 0.42, headDY: 10, faceGlow: 1, thumbFlick: 0.6}),
  // duduk di kursi rotan, headphone, tangan di sandaran, angguk asal tanpa melihat istri
  nodding_without_listening: mk({...SIT_C, armR: ikArm(-1, -118, -44), armL: ikArm(1, 118, -44), absentNod: 1, turn: -0.15}),
  // duduk bersandar santai di kursi rotan, headphone, kaki kiri menyilang, HP di tangan kanan, kepala goyang ikut musik
  wearing_headphones_at_patio: mk({...SIT_C, lean: -6, legL: {a: -8, b: -50}, armR: ikArm(-1, -40, -84, 0), armL: ikArm(1, 120, -46), groove: 1, pitch: 0.06, faceGlow: 0.3}),
  // duduk, HP di pangkuan di bawah meja, dua jempol mengetik cepat, kepala menunduk
  typing_search_under_table: mk({...SIT_C, armR: ikArm(-1, -26, -62, 0), armL: ikArm(1, 26, -62, 0), typeLow: 1, pitch: 0.48, headDY: 10, faceGlow: 0.7, lean: 3}),
  // duduk di kursi rotan gemetar sakau: dua tangan mencengkeram sandaran, kaki goyang, bahu naik
  shaking_restless_on_rattan_chair: mk({...SIT_C, armR: ikArm(-1, -120, -40), armL: ikArm(1, 120, -40), shiver: 1, shoulder: 0.45, pitch: 0.05}),
  // berdiri menghadap rak (kanan), lengan lunglai, goyang pelan kosong
  staring_blank_at_family_shelf: mk({turn: 0.5, armR: ikArm(-1, -54, -10), armL: ikArm(1, 74, -14), sway: 1, headTilt: 5, pitch: -0.04, shoulder: -0.2}),
  // duduk di tepi kasur bersandar ke belakang (tangan menopang), tertawa lepas
  laughing_on_bed_edge_with_wife: mk({...SIT_BED, lean: -7, turn: 0.2, armR: ikArm(-1, -136, -30), armL: ikArm(1, 136, -26), laugh: 1, pitch: -0.1}),
  // duduk di kasur, HP disodorkan tangan kiri, telunjuk kanan menusuk layar (menuntut)
  pointing_phone_demanding_on_bed: mk({...SIT_BED, turn: 0.35, lean: 6, armL: ikArm(1, 184, -214), armR: ikArm(-1, 124, -210, 0), pointR: 1, demand: 1, pitch: 0.02}),
  // duduk di kasur, tangan terlipat rendah (HP di tangan), menatap dingin ke kanan
  sitting_on_bed_watching_cold: mk({...SIT_BED, turn: 0.45, armR: ikArm(-1, 44, -92, 0), armL: ikArm(1, -30, -84, 0), pitch: -0.02, headTilt: -3, sway: 0.4}),
  // janji: telapak kanan terangkat (sumpah), tangan kiri di dada, senyum dibuat-buat
  promising_with_raised_palm: mk({armR: ikArm(-1, -120, -338), armL: ikArm(1, 12, -150, 0), palmR: 1, palmL: 1, oath: 1, headTilt: -4}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video SERIBU ADEGAN: 18 pose BARU (props di SeribuProps.tsx). ikArm = frame torso (pinggul 0,0; bahu +-66,-156; kepala 0,-296).
 * R = tangan kanan karakter (kiri layar), L = kiri karakter (kanan layar). */
const POCKET_R = ikArm(-1, -70, -14, 0), POCKET_L = ikArm(1, 70, -14, 0);
export const REACH_IN_L = ikArm(1, 140, -176), REACH_OUT_L = ikArm(1, 212, -206);
export const KICK_WIND = {a: -16, b: -74}, KICK_HIT = {a: 74, b: -6};
export const HES_IN_L = ikArm(1, 92, -126), HES_OUT_L = ikArm(1, 214, -176);
const SIT_PORCH = {pelvisY: 104, legR: {a: 16, b: -20}, legL: {a: 16, b: -20}, thighS: 0.42, shinS: 0.96};
Object.assign(POSES, {
  // berdiri dekat halte, dua tangan di saku jaket, kepala menyapu kiri -> kanan mengikuti orang lewat (di luar frame)
  turning_head_following_passerby: mk({armR: POCKET_R, armL: POCKET_L, follow: 1, shoulder: 0.1, legR: {a: 6, b: -3}, legL: {a: 3, b: -2}}),
  // telunjuk kiri mengetuk pelipis kanan-layar, kepala sedikit miring ke tangan, tangan kanan di saku
  tapping_temple_imagining: mk({armL: ikArm(1, 92, -326), pointL: 1, armR: POCKET_R, templeTap: 1, headTilt: 7, turn: 0.1, pitch: -0.06}),
  // lengan kiri terulur ke depan-kanan setinggi bahu, telapak terbuka menggapai udara kosong, condong maju
  reaching_hand_into_empty_air: mk({armL: REACH_OUT_L, palmL: 1, armR: ikArm(-1, -56, -40), reachAir: 1, lean: 7, turn: 0.3, pitch: -0.05,
    legR: {a: 2, b: -2}, legL: {a: 14, b: -8}}),
  // berdiri sendirian di halte, tangan di saku, bahu turun-maju, kepala menunduk, sesekali menengok jalan
  standing_alone_at_bus_stop: mk({armR: POCKET_R, armL: POCKET_L, shoulder: 0.32, pitch: 0.2, headDY: 6, lonely: 1, headTilt: -3}),
  // setengah duduk bersandar di kap mobil (di belakang), dua telapak bertumpu di kap, kaki lurus menyilang ke depan
  leaning_on_parked_car_hood: mk({pelvisY: 182, lean: -9, armR: ikArm(-1, -112, 8, 0), armL: ikArm(1, 112, 8, 0), legR: {a: 22, b: -6}, legL: {a: -12, b: -4},
    thighS: 0.94, hoodTap: 1, headTilt: -4, turn: 0.15}),
  // mendongak ke papan reklame, tangan kiri di tengkuk, tangan kanan menggantung
  looking_up_at_billboard: mk({armL: ikArm(1, 84, -262), armR: ikArm(-1, -58, -16), pitch: -0.42, headDY: -2, gazeUp: 1, lean: -3, headTilt: 4}),
  // menghitung dengan jari: tangan kiri terangkat di depan dada (jumlah jari = propK), telunjuk kanan menyentuh jari
  counting_on_fingers: mk({armL: ikArm(1, 112, -178), armR: ikArm(-1, 58, -170, 0), pointR: 1, countBob: 1, pitch: 0.12, headTilt: 5, turn: 0.12}),
  // berjalan pelan ke kanan sepanjang jalan panjang, tangan di saku, kepala sedikit menunduk
  walking_along_long_road: mk({walk: 0.75, turn: 0.62, armR: POCKET_R, armL: POCKET_L, pocketWalk: 1, pitch: 0.12, lean: 2}),
  // dua lembar scan otak diangkat di kiri & kanan setinggi bahu, kepala menoleh bergantian membandingkan
  comparing_two_scans_in_hands: mk({armR: ikArm(-1, -168, -262), armL: ikArm(1, 168, -262), compare: 1, shoulder: 0.2, pitch: -0.04}),
  // dua telapak di depan dada dikibas keluar ("ah enggak lah"), kepala geleng kecil
  waving_off_hands_dismissive: mk({armR: ikArm(-1, -128, -150), armL: ikArm(1, 128, -150), palmR: 1, palmL: 1, dismiss: 1, shake: 0.35, lean: -3}),
  // HP dipegang dua tangan di depan dada, jempol mengetik keras, bahu naik, condong maju
  typing_angry_comment: mk({armR: ikArm(-1, -24, -168, 0), armL: ikArm(1, 24, -168, 0), angryType: 1, pitch: 0.34, headDY: 8, lean: 5, shoulder: 0.4, faceGlow: 0.8}),
  // angkat bahu cuek: telapak terbuka menghadap atas di samping pinggang, kepala miring
  shrugging_whatever: mk({armR: ikArm(-1, -176, -112), armL: ikArm(1, 176, -112), palmR: 1, palmL: 1, shrugPulse: 1, headTilt: 9, pitch: -0.05}),
  // berdiri di pagar teriak ke arah pintu (kanan): tangan kiri mencengkeram pagar, kepalan kanan tegang, badan condong maju
  standing_at_gate_yelling: mk({turn: 0.45, lean: 9, armL: ikArm(1, 150, -128), armR: ikArm(-1, -40, -30, 0), yellPulse: 1, pitch: -0.1, shoulder: 0.45}),
  // menendang sepeda kecil menjauh (ke kanan) dengan kaki kiri; lengan mengimbangi
  kicking_away_small_bicycle: mk({turn: 0.4, lean: -6, armR: ikArm(-1, -150, -150), armL: ikArm(1, 110, -70), kickK: 1, legL: KICK_HIT, legR: {a: 8, b: -6}}),
  // mondar-mandir di bawah jendela kamar mandi, tangan kiri mengusap tengkuk, tangan kanan di saku
  pacing_outside_bathroom_window: mk({walk: 0.7, pace: 1, armL: ikArm(1, 40, -318), armR: POCKET_R, pocketWalk: 1, pitch: 0.06}),
  // duduk di anak tangga teras, laptop di pangkuan, tangan di keyboard, membeku menatap layar
  sitting_on_porch_laptop_frozen: mk({...SIT_PORCH, turn: 0.28, armR: ikArm(-1, -38, -46, 0), armL: ikArm(1, 38, -46, 0), frozen: 1, pitch: 0.28, headDY: 6, faceGlow: 0.6}),
  // ragu di depan pintu kaca apotek (kanan): kertas resep di tangan kanan, tangan kiri maju-mundur ke gagang pintu
  standing_hesitant_at_pharmacy_door: mk({turn: 0.42, armR: ikArm(-1, -40, -88, 0), armL: HES_OUT_L, hesitate: 1, paperShake: 0.5, shoulder: 0.25, pitch: 0.04}),
  // memegang kertas resep "DISFUNGSI EREKSI" dua tangan di depan dada, menunduk membaca, kertas gemetar
  holding_prescription_paper: mk({armR: ikArm(-1, -46, -182, 0), armL: ikArm(1, 46, -182, 0), paperShake: 1, pitch: 0.3, headDY: 6, shoulder: 0.3}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video DIGUYUR DOPAMIN: 19 pose BARU (props di DopaminProps.tsx). ikArm = frame torso (pinggul 0,0; bahu +-66,-156; kepala 0,-296;
 * mulut y -240). R = tangan kanan karakter (kiri layar), L = kiri karakter (kanan layar). Duduk: bangku kayu (dpOuterBack) dudukan y -140. */
export const SIP_REST_R = ikArm(-1, -58, -104, 1), SIP_UP_R = ikArm(-1, -20, -236, 0);
export const ASK_HANG_R = ikArm(-1, -84, -16);
export const SWING_PIVOT = 720; // puncak rantai ayunan (di atas lantai, satuan rig)
const SIT_DP = {pelvisY: 150, legR: {a: 24, b: -32}, legL: {a: 22, b: -30}, thighS: 0.45, shinS: 1.0};
Object.assign(POSES, {
  // duduk di bangku warung, tangan kanan memegang gelas kopi (diseruput berkala), lengan kiri bertumpu di meja
  sipping_coffee_at_stall: mk({...SIT_DP, armR: SIP_REST_R, armL: ikArm(1, 96, -88, 1), sip: 1, turn: -0.12, headTilt: -3, pitch: 0.04}),
  // duduk, HP digenggam dua tangan rendah di pangkuan (di bawah meja), kepala menunduk dalam, berkala melirik waspada
  holding_phone_low_under_table: mk({...SIT_DP, armR: ikArm(-1, -24, -26, 1), armL: ikArm(1, 24, -26, 1), lean: 7, pitch: 0.55, headDY: 14,
    shoulder: 0.25, faceGlow: 0.9, sneakPeek: 1}),
  // berdiri, bahu naik, dua telapak digosok di depan dada, kepala miring nyengir
  grinning_guilty_pleasure: mk({armR: ikArm(-1, -14, -116, 1), armL: ikArm(1, 14, -112, 1), shoulder: 0.4, headTilt: 7, pitch: 0.06, lean: 2, turn: 0.12, handRub: 1}),
  // lengan kanan menyilang di perut menahan siku kiri, jari kiri di dagu, angguk pelan "hmm"
  nodding_slowly_hmm: mk({armR: ikArm(-1, 62, -92, 1), armL: ikArm(1, 34, -222, 0), headTilt: 4, turn: 0.08, slowNod: 1}),
  // berdiri di bawah ember, kepala mendongak, lengan terbuka ke bawah-samping telapak menadah, goyang mabuk kepayang
  standing_under_dripping_bucket: mk({armR: ikArm(-1, -172, -60, 0), armL: ikArm(1, 172, -60, 0), palmR: 1, palmL: 1, pitch: -0.34, headDY: -2, shoulder: 0.15,
    legR: {a: 8, b: -5}, legL: {a: 8, b: -5}, bliss: 1}),
  // dua tangan terangkat setinggi kepala telapak terbuka "apa yang terjadi?", bahu naik, kepala miring
  raising_hands_asking_what: mk({armR: ikArm(-1, -176, -268), armL: ikArm(1, 176, -268), palmR: 1, palmL: 1, shoulder: 0.5, headTilt: -7, lean: -2, askPump: 1}),
  // duduk merosot di bangku kayu: badan bersandar mundur, kaki selonjor, lengan lunglai di dudukan, kepala terkulai
  sitting_slumped_on_wooden_bench: mk({pelvisY: 128, lean: -9, torsoSY: 0.95, legR: {a: 38, b: -18}, legL: {a: 32, b: -14}, thighS: 0.55, shinS: 1.02,
    armR: ikArm(-1, -146, 12), armL: ikArm(1, 148, 14), headTilt: 13, pitch: 0.26, headDY: 12, shoulder: -0.15, slump: 1}),
  // duduk condong ke depan, siku kiri di lutut, dagu bertumpu di kepalan, tangan kanan di lutut kanan, menyimak
  chin_on_fist_listening: mk({...SIT_DP, lean: 11, armL: ikArm(1, 22, -208, 0), armR: ikArm(-1, -62, -44, 1), pitch: 0.06, headTilt: 7, turn: 0.15, chinNod: 1}),
  // berdiri, dua lengan meregang lurus ke atas kepala, badan meliuk, menguap lebar
  yawning_stretching_on_dock: mk({armR: ikArm(-1, -60, -420), armL: ikArm(1, 60, -420), lean: -3, pitch: -0.18, yawn: 1, stretchYawn: 1,
    legR: {a: 6, b: -3}, legL: {a: 6, b: -3}}),
  // dua telapak menahan sisi kepala yang berat, kepala terkulai miring, lutut sedikit tertekuk
  holding_head_heavy: mk({armR: ikArm(-1, -100, -286, 1), armL: ikArm(1, 100, -286, 1), headTilt: 0, pitch: 0.3, headDY: 10, lean: 4, shoulder: 0.3,
    pelvisY: 220, legR: {a: 9, b: -14}, legL: {a: 9, b: -14}, heavyHead: 1}),
  // bahu naik, dua telapak menengadah di depan perut didorong maju "hasilnya apa?", kepala maju
  shrugging_asking_result: mk({armR: ikArm(-1, -104, -112), armL: ikArm(1, 104, -112), palmR: 1, palmL: 1, shoulder: 0.65, lean: 6, headDY: 6, pitch: -0.06,
    headTilt: -5, shrugAsk: 1}),
  // dua tangan memegang peta kertas terbuka di depan dada, kepala miring bingung, peta diputar-putar
  staring_at_blank_map: mk({armR: ikArm(-1, -100, -140, 0), armL: ikArm(1, 100, -140, 0), pitch: 0.18, headTilt: 8, mapTurn: 1}),
  // tangan kanan tanda OK di depan dada, angguk cepat 2x
  nodding_quick_ok: mk({armR: ikArm(-1, -100, -172, 1), armL: ikArm(1, 72, -16), headTilt: -3, okNod: 1}),
  // berbalik menjauh (menghadap kiri layar), jalan malas menyeret, tangan kiri mengibas ke belakang bahu
  turning_away_from_hurdle: mk({turn: -0.62, walk: 0.42, armR: ikArm(-1, -70, -10), armL: ikArm(1, 118, -252), palmL: 1, shoulder: 0.3, pitch: 0.16, lean: -1,
    trudge: 1, pocketWalk: 0.7}),
  // tangan kanan menggaruk kepala atas pelan, kepala miring ke tangan, tangan kiri menggantung
  scratching_head_slow: mk({armR: ikArm(-1, -100, -372, 1), armL: ikArm(1, 72, -14), headTilt: -6, pitch: 0.06, slowScratch: 1}),
  // dua tangan saling menggenggam di depan perut, angguk 2x setuju
  nodding_twice_agree: mk({armR: ikArm(-1, -12, -72, 1), armL: ikArm(1, 12, -72, 1), headTilt: 3, twiceNod: 1}),
  // HP di tangan kiri setinggi dada, telunjuk kanan menyapu folder melayang di udara, wajah diterangi layar
  scrolling_folders_under_streetlight: mk({armL: ikArm(1, 54, -112, 1), armR: ikArm(-1, -150, -252), pointR: 1, faceGlow: 0.75, pitch: 0.02, turn: -0.12,
    swipeAir: 1}),
  // berdiri lunglai, lengan menggantung, kepala sedikit terangkat menatap jauh kosong
  gazing_far_empty_eyes: mk({armR: ikArm(-1, -80, -8), armL: ikArm(1, 80, -8), shoulder: -0.08, pitch: -0.12, headTilt: -3, farGaze: 1}),
  // duduk di ayunan, dua tangan menggenggam rantai di atas bahu, kaki menggantung, bengong; badan berayun pendulum
  sitting_on_swing_daydreaming: mk({pelvisY: 150, legR: {a: 16, b: -14}, legL: {a: 10, b: -8}, thighS: 0.45, armR: ikArm(-1, -96, -236, 1), armL: ikArm(1, 96, -236, 1),
    pitch: 0.08, headTilt: 8, swingSeat: 1}),
} as Partial<Record<PoseName, Pose>>);

/* ---- video SEJAK REMAJA: 43 pose BARU (rigRemaja.ts) ---- */
Object.assign(POSES, rjPoses(mk as never, ikArm));
const RJ_SET = new Set<string>(RJ_NAMES);

// Posisi tangan di koordinat dunia (tanpa gerak idle) untuk menyambung tali/tali kekang.
export const handWorld = (pose: PoseName, side: -1 | 1, x: number, y: number, scale: number) => {
  const P = POSES[pose];
  const l = side === -1 ? P.armR : P.armL;
  const th = 178 * P.torsoSY;
  const rot = (P.lean * Math.PI) / 180;
  const a1 = side * l.a, a2 = a1 + side * l.b;
  const d = (g: number) => [Math.sin((g * Math.PI) / 180), Math.cos((g * Math.PI) / 180)];
  const hx = side * 66 + d(a1)[0] * 84 + d(a2)[0] * 78;
  const hy = -th + 22 + d(a1)[1] * 84 + d(a2)[1] * 78;
  const rx = hx * Math.cos(rot) - hy * Math.sin(rot);
  const ry = hx * Math.sin(rot) + hy * Math.cos(rot);
  return {x: x + rx * scale, y: y + (ry - P.pelvisY) * scale};
};

/* ---------------- ekspresi ---------------- */
type Brow = {y: number; rot: number};
type Eye = {lid: number; lidB: number; iris: number; dx: number; dy: number; div: number};
type ExprDef = {
  mouth: string; browR: Brow; browL: Brow; eye: Eye;
  tears: number; sweat: number; blush: number; angry: number; dazed: number; teeth: number;
  sparkle: number; panic: number; spiral: number; jit: number; dart: number; messy: number; load: number;
};

const M = {
  neutral: 'M -17 0 Q 0 5 17 0 Q 0 9 -17 0 Z',
  happy: 'M -27 -4 Q 0 2 27 -4 Q 22 24 0 26 Q -22 24 -27 -4 Z',
  smirk: 'M -18 3 Q 4 5 23 -9 Q 8 12 -18 6 Z',
  sad: 'M -19 10 Q 0 -7 19 10 Q 0 0 -19 10 Z',
  guilty: 'M -17 5 Q -8 0 0 5 Q 8 9 17 3 Q 8 12 0 9 Q -8 4 -17 8 Z',
  shocked: 'M -13 2 C -13 -18 13 -18 13 2 C 13 26 -13 26 -13 2 Z',
  worried: 'M -21 6 Q -10 -3 0 4 Q 10 11 21 2 Q 10 14 0 9 Q -10 2 -21 10 Z',
  angry: 'M -24 -2 Q 0 -9 24 -2 L 21 13 Q 0 8 -21 13 Z',
  thinking: 'M -6 5 Q 8 1 19 -3 Q 12 7 -6 8 Z',
  determined: 'M -21 1 Q 0 -1 21 -3 Q 1 8 -21 1 Z',
  dazed: 'M -14 0 Q 0 -3 14 2 Q 7 17 -3 15 Q -14 11 -14 0 Z',
  crying: 'M -26 14 Q 0 -16 26 14 Q 0 6 -26 14 Z',
  bored: 'M -18 4 Q 2 6 20 1 Q 2 10 -18 7 Z',
  curious: 'M -9 2 C -9 -9 9 -9 9 2 C 9 12 -9 12 -9 2 Z',
  hooked: 'M -22 -2 Q 0 4 22 -2 Q 18 16 0 18 Q -18 16 -22 -2 Z',
  panicked: 'M -24 -4 Q -12 -12 0 -6 Q 12 -12 24 -4 Q 22 26 0 28 Q -22 26 -24 -4 Z',
  hypnotized: 'M -14 2 Q 0 -4 14 4 Q 8 18 -2 16 Q -14 12 -14 2 Z',
  stressed: 'M -22 0 Q 0 -6 22 0 L 20 10 Q 0 6 -20 10 Z',
  jittery: 'M -20 4 Q -14 -2 -7 4 Q 0 10 7 4 Q 14 -2 20 4 Q 14 10 7 8 Q 0 14 -7 8 Q -14 2 -20 8 Z',
  lonely: 'M -14 8 Q 0 0 14 8 Q 0 3 -14 8 Z',
  tempted: 'M -18 2 Q 2 8 22 -6 Q 10 12 -18 6 Z',
  proud: 'M -24 -2 Q 0 4 24 -2 Q 18 16 0 18 Q -18 16 -24 -2 Z',
  laughing: 'M -28 -6 Q 0 0 28 -6 Q 24 30 0 32 Q -24 30 -28 -6 Z',
  lethargic: 'M -16 4 Q 0 6 16 4 Q 6 12 -8 10 Q -16 8 -16 4 Z',
  flat: 'M -18 2 L 18 2 L 18 7 L -18 7 Z',
  relieved: 'M -20 0 Q 0 10 20 0 Q 0 15 -20 0 Z',
  sleepy: 'M -6 4 C -6 -3 6 -3 6 4 C 6 10 -6 10 -6 4 Z',
};
const YAWN = 'M -18 -6 C -18 -30 18 -30 18 -6 C 18 30 -18 30 -18 -6 Z';
const WHISTLE = 'M -6 2 C -6 -5 6 -5 6 2 C 6 8 -6 8 -6 2 Z';

const E = (o: Partial<Eye>): Eye => ({lid: 0.12, lidB: 0, iris: 1, dx: 0, dy: 0, div: 0, ...o});
const D = (o: Partial<ExprDef> & {mouth: string}): ExprDef => ({
  browR: {y: 0, rot: 0}, browL: {y: 0, rot: 0}, eye: E({}),
  tears: 0, sweat: 0, blush: 0, angry: 0, dazed: 0, teeth: 0, sparkle: 0, panic: 0, spiral: 0, jit: 0, dart: 0, messy: 0, load: 0, ...o,
});

export const EXPR: Record<Expression, ExprDef> = {
  neutral: D({mouth: M.neutral}),
  happy: D({mouth: M.happy, browR: {y: -7, rot: -4}, browL: {y: -7, rot: 4}, eye: E({lid: 0.05, lidB: 0.35}), blush: 0.7, teeth: 1}),
  smirk: D({mouth: M.smirk, browR: {y: 0, rot: 6}, browL: {y: -9, rot: 6}, eye: E({lid: 0.35, dx: 0.3})}),
  sad: D({mouth: M.sad, browR: {y: -3, rot: -16}, browL: {y: -3, rot: 16}, eye: E({lid: 0.38, dy: 0.4})}),
  guilty: D({mouth: M.guilty, browR: {y: -2, rot: -14}, browL: {y: -2, rot: 14}, eye: E({lid: 0.32, dx: -0.6, dy: 0.5}), blush: 0.5, sweat: 0.6}),
  shocked: D({mouth: M.shocked, browR: {y: -16, rot: -4}, browL: {y: -16, rot: 4}, eye: E({lid: 0, iris: 0.62})}),
  worried: D({mouth: M.worried, browR: {y: -8, rot: -18}, browL: {y: -8, rot: 18}, eye: E({lid: 0.12, iris: 0.85}), sweat: 1}),
  angry: D({mouth: M.angry, browR: {y: 6, rot: 22}, browL: {y: 6, rot: -22}, eye: E({lid: 0.36, iris: 0.8}), angry: 1, teeth: 1}),
  thinking: D({mouth: M.thinking, browR: {y: 2, rot: 4}, browL: {y: -12, rot: 8}, eye: E({lid: 0.2, dx: 0.55, dy: -0.6})}),
  determined: D({mouth: M.determined, browR: {y: 4, rot: 12}, browL: {y: 4, rot: -12}, eye: E({lid: 0.28})}),
  dazed: D({mouth: M.dazed, browR: {y: -10, rot: -6}, browL: {y: -6, rot: 2}, eye: E({lid: 0.3, iris: 0.42, div: 1, dy: 0.3}), dazed: 1}),
  bored: D({mouth: M.bored, browR: {y: 4, rot: 2}, browL: {y: 5, rot: -2}, eye: E({lid: 0.55, lidB: 0.1, dx: -0.3, dy: 0.2})}),
  curious: D({mouth: M.curious, browR: {y: -2, rot: 2}, browL: {y: -15, rot: 6}, eye: E({lid: 0.02, iris: 1.05, dx: 0.3, dy: -0.3})}),
  hooked: D({mouth: M.hooked, browR: {y: -10, rot: -2}, browL: {y: -10, rot: 2}, eye: E({lid: 0, iris: 1.3, dy: 0.1}), sparkle: 1, blush: 0.6, teeth: 1}),
  panicked: D({mouth: M.panicked, browR: {y: -18, rot: -14}, browL: {y: -18, rot: 14}, eye: E({lid: 0, iris: 0.48}), sweat: 1, panic: 1}),
  hypnotized: D({mouth: M.hypnotized, browR: {y: -8, rot: -4}, browL: {y: -8, rot: 4}, eye: E({lid: 0.05, iris: 1}), spiral: 1, dazed: 0.6}),
  sweaty_stressed: D({mouth: M.stressed, browR: {y: 2, rot: -18}, browL: {y: 2, rot: 18}, eye: E({lid: 0.3, iris: 0.8}), sweat: 1, panic: 0.7, teeth: 1}),
  jittery: D({mouth: M.jittery, browR: {y: -10, rot: -16}, browL: {y: -10, rot: 16}, eye: E({lid: 0.05, iris: 0.6}), sweat: 0.6, jit: 1}),
  lonely: D({mouth: M.lonely, browR: {y: -2, rot: -12}, browL: {y: -2, rot: 12}, eye: E({lid: 0.45, dx: -0.5, dy: 0.6})}),
  tempted: D({mouth: M.tempted, browR: {y: -6, rot: -4}, browL: {y: -10, rot: 6}, eye: E({lid: 0.35, dx: 0.6, iris: 1.1}), blush: 0.6, sparkle: 0.35}),
  proud: D({mouth: M.proud, browR: {y: -4, rot: 6}, browL: {y: -4, rot: -6}, eye: E({lid: 0.5, lidB: 0.3}), teeth: 1, blush: 0.3}),
  laughing: D({mouth: M.laughing, browR: {y: -8, rot: -6}, browL: {y: -8, rot: 6}, eye: E({lid: 0.72, lidB: 0.5}), teeth: 1, blush: 0.8}),
  lethargic: D({mouth: M.lethargic, browR: {y: 6, rot: -6}, browL: {y: 6, rot: 6}, eye: E({lid: 0.68, iris: 0.8, dy: 0.5})}),
  restless: D({mouth: M.worried, browR: {y: -6, rot: -14}, browL: {y: -6, rot: 14}, eye: E({lid: 0.15, iris: 0.8}), dart: 1, sweat: 0.4}),
  focused: D({mouth: M.flat, browR: {y: 6, rot: 8}, browL: {y: 6, rot: -8}, eye: E({lid: 0.32, dy: 0.5})}),
  relieved: D({mouth: M.relieved, browR: {y: -8, rot: -8}, browL: {y: -8, rot: 8}, eye: E({lid: 0.62, lidB: 0.2}), blush: 0.3}),
  sleepy: D({mouth: M.sleepy, browR: {y: 6, rot: -4}, browL: {y: 6, rot: 4}, eye: E({lid: 0.85, iris: 0.8})}),
  confused_morning: D({mouth: M.jittery, browR: {y: 4, rot: 4}, browL: {y: -14, rot: 8}, eye: E({lid: 0.45, dx: 0.3}), messy: 1}),
  confident: D({mouth: M.smirk, browR: {y: 4, rot: 10}, browL: {y: 2, rot: -12}, eye: E({lid: 0.22, dx: 0.1})}),
  nervous: D({mouth: M.worried, browR: {y: -8, rot: -16}, browL: {y: -8, rot: 16}, eye: E({lid: 0.08, iris: 0.75, dx: -0.3}), sweat: 0.7}),
  flat: D({mouth: M.flat, browR: {y: 3, rot: 0}, browL: {y: 3, rot: 0}, eye: E({lid: 0.5})}),
  smug: D({mouth: 'M -24 2 Q 4 8 26 -10 Q 10 14 -24 7 Z', browR: {y: 2, rot: 8}, browL: {y: -10, rot: 4}, eye: E({lid: 0.42, dx: 0.25}), blush: 0.15}),
  lazy: D({mouth: 'M -16 4 Q 0 7 16 3 Q 2 10 -16 8 Z', browR: {y: 7, rot: -4}, browL: {y: 7, rot: 4}, eye: E({lid: 0.62, iris: 0.85, dy: 0.3})}),
  empty: D({mouth: M.flat, browR: {y: 1, rot: 0}, browL: {y: 1, rot: 0}, eye: E({lid: 0.3, iris: 0.55, dy: 0.15}), dazed: 0.15}),
  obsessive: D({mouth: M.stressed, browR: {y: -6, rot: 14}, browL: {y: -6, rot: -14}, eye: E({lid: 0, iris: 0.5, dy: 0.1}), sweat: 0.5, jit: 0.4, teeth: 1}),
  irritated: D({mouth: 'M -20 4 Q 0 -2 20 4 L 18 10 Q 0 6 -18 10 Z', browR: {y: 5, rot: 18}, browL: {y: 5, rot: -18}, eye: E({lid: 0.38, iris: 0.85}), angry: 0.45}),
  smirk_denial: D({mouth: M.smirk, browR: {y: -4, rot: 4}, browL: {y: -12, rot: 6}, eye: E({lid: 0.35, dx: 0.7, dy: -0.6})}),
  serious: D({mouth: 'M -16 3 Q 0 1 16 3 L 16 6 Q 0 5 -16 6 Z', browR: {y: 5, rot: 9}, browL: {y: 5, rot: -9}, eye: E({lid: 0.22, iris: 0.95})}),
  cold: D({mouth: 'M -18 3 L 18 3 L 18 7 L -18 7 Z', browR: {y: 5, rot: 6}, browL: {y: 5, rot: -6}, eye: E({lid: 0.42, iris: 0.8})}),
  oblivious: D({mouth: 'M -6 3 C -6 -3 6 -3 6 3 C 6 8 -6 8 -6 3 Z', browR: {y: -8, rot: -2}, browL: {y: -10, rot: 4}, eye: E({lid: 0.15, dx: 0.5, dy: -0.85})}),
  confused: D({mouth: M.jittery, browR: {y: 4, rot: 8}, browL: {y: -14, rot: 6}, eye: E({lid: 0.12, dx: -0.3, iris: 0.9})}),
  excited: D({mouth: M.laughing, browR: {y: -12, rot: -8}, browL: {y: -12, rot: 8}, eye: E({lid: 0, iris: 1.15, dy: -0.1}), sparkle: 0.6, blush: 0.6, teeth: 1}),
  explosive: D({mouth: M.panicked, browR: {y: 8, rot: 26}, browL: {y: 8, rot: -26}, eye: E({lid: 0.1, iris: 0.45}), angry: 1, teeth: 1, jit: 0.8}),
  daydreaming: D({mouth: 'M -16 2 Q 0 10 16 2 Q 0 12 -16 2 Z', browR: {y: -6, rot: -4}, browL: {y: -6, rot: 4}, eye: E({lid: 0.28, iris: 0.6, dx: 0.4, dy: -0.6}), blush: 1.4}),
  ashamed: D({mouth: M.guilty, browR: {y: -3, rot: -18}, browL: {y: -3, rot: 18}, eye: E({lid: 0.5, dx: -0.5, dy: 0.8}), blush: 0.7, sweat: 0.4}),
  lost: D({mouth: 'M -12 4 Q 0 0 12 4 Q 0 8 -12 4 Z', browR: {y: -8, rot: -10}, browL: {y: -14, rot: 4}, eye: E({lid: 0.1, iris: 0.8, dx: -0.4, dy: -0.2})}),
  tired: D({mouth: M.lethargic, browR: {y: 6, rot: -8}, browL: {y: 6, rot: 8}, eye: E({lid: 0.6, lidB: 0.15, iris: 0.85, dy: 0.4}), sweat: 0.6}),
  unfocused: D({mouth: M.flat, browR: {y: -2, rot: -4}, browL: {y: 0, rot: 2}, eye: E({lid: 0.32, iris: 0.6, div: 1}), dazed: 0.35}),
  empty_stare: D({mouth: 'M -14 3 L 14 3 L 14 6 L -14 6 Z', browR: {y: 2, rot: 0}, browL: {y: 2, rot: 0}, eye: E({lid: 0.22, iris: 0.42})}),
  avoiding_eye_contact: D({mouth: M.guilty, browR: {y: -2, rot: -12}, browL: {y: -2, rot: 12}, eye: E({lid: 0.42, dx: -0.9, dy: 0.7}), sweat: 0.3}),
  struggling: D({mouth: 'M -24 -2 Q 0 -6 24 -2 L 22 10 Q 0 6 -22 10 Z', browR: {y: -4, rot: -20}, browL: {y: -4, rot: 20},
    eye: E({lid: 0.42, lidB: 0.2, iris: 0.8}), teeth: 1, sweat: 1, jit: 0.5}),
  blank: D({mouth: 'M -10 4 L 10 4 L 10 7 L -10 7 Z', browR: {y: -6, rot: 0}, browL: {y: -6, rot: 0}, eye: E({lid: 0, iris: 0.32}), load: 1}),
  hopeless: D({mouth: 'M -18 10 Q 0 0 18 10 Q 0 5 -18 10 Z', browR: {y: -4, rot: -20}, browL: {y: -4, rot: 20},
    eye: E({lid: 0.58, lidB: 0.1, iris: 0.8, dy: 0.8}), sweat: 0.2}),
  sneaky: D({mouth: 'M -20 4 Q 2 8 22 -6 Q 8 12 -20 7 Z', browR: {y: 4, rot: 14}, browL: {y: -6, rot: 2}, eye: E({lid: 0.5, dx: 0.85, dy: 0.1})}),
  anxious: D({mouth: 'M -18 6 Q -9 0 0 6 Q 9 12 18 4 Q 9 14 0 10 Q -9 4 -18 10 Z', browR: {y: -10, rot: -20}, browL: {y: -10, rot: 20}, eye: E({lid: 0.06, iris: 0.6}), sweat: 0.8, dart: 0.8}),
  sweaty: D({mouth: 'M -22 0 Q 0 -5 22 0 L 20 9 Q 0 5 -20 9 Z', browR: {y: -4, rot: -16}, browL: {y: -4, rot: 16}, eye: E({lid: 0.36, iris: 0.85}), sweat: 1, panic: 0.6, teeth: 1, blush: 0.4}),
  embarrassed: D({mouth: 'M -20 2 Q 0 12 20 2 Q 0 16 -20 2 Z', browR: {y: -8, rot: -12}, browL: {y: -8, rot: 12}, eye: E({lid: 0.4, lidB: 0.2, dx: -0.7, dy: 0.4}), blush: 1.6, sweat: 0.7, teeth: 1}),
  sweaty_restless: D({mouth: 'M -20 3 Q -10 -3 0 3 Q 10 9 20 1 Q 10 12 0 8 Q -10 2 -20 8 Z', browR: {y: -7, rot: -15}, browL: {y: -5, rot: 13}, eye: E({lid: 0.1, iris: 0.78}), sweat: 1, dart: 1, blush: 0.3}),
  calm: D({mouth: 'M -16 1 Q 0 7 16 1 Q 0 9 -16 1 Z', browR: {y: -2, rot: -2}, browL: {y: -2, rot: 2}, eye: E({lid: 0.42})}),
  // kortisol (BARU): routine_blank = rutinitas kosong (kelopak setengah, tatapan lurus kosong, mulut garis datar), tense = tegang (alis menekuk turun,
  // gigi dirapatkan, mata melebar sedikit, keringat)
  routine_blank: D({mouth: 'M -17 3 Q 0 4 17 3 Q 0 7 -17 3 Z', browR: {y: 3, rot: 0}, browL: {y: 3, rot: 0}, eye: E({lid: 0.48, iris: 0.92})}),
  tense: D({mouth: 'M -20 0 L 20 0 Q 21 6 19 11 L -19 11 Q -21 6 -20 0 Z', browR: {y: 3, rot: 16}, browL: {y: 3, rot: -16}, eye: E({lid: 0.14, iris: 0.72}), teeth: 1, sweat: 0.7, jit: 0.2}),
  disappointed: D({mouth: 'M -19 8 Q 0 -3 19 8 Q 0 3 -19 8 Z', browR: {y: -4, rot: -12}, browL: {y: -4, rot: 12}, eye: E({lid: 0.44, dy: 0.5, iris: 0.95})}),
  peaceful: D({mouth: 'M -18 0 Q 0 9 18 0 Q 0 12 -18 0 Z', browR: {y: -4, rot: -4}, browL: {y: -4, rot: 4}, eye: E({lid: 0.8, lidB: 0.1}), blush: 0.4}),
  // melotot: mata terbuka penuh, iris kecil, alis naik tinggi, mulut terbuka kaget
  bulging: D({mouth: 'M -15 2 C -15 -20 15 -20 15 2 C 15 30 -15 30 -15 2 Z', browR: {y: -20, rot: -8}, browL: {y: -20, rot: 8}, eye: E({lid: 0, iris: 0.42}), sweat: 0.8}),
  // ---- ekspresi BARU video nikah ----
  // jauh: tatapan kosong ke kejauhan samping, kelopak setengah, mulut datar
  distant: D({mouth: 'M -15 3 Q 0 5 15 2 Q 0 8 -15 6 Z', browR: {y: 3, rot: -2}, browL: {y: 4, rot: 2}, eye: E({lid: 0.4, iris: 0.72, dx: 0.85, dy: -0.15})}),
  // defensif: alis turun-merapat, mata menyipit waspada, bibir terkatup tegang
  defensive: D({mouth: 'M -16 6 Q 0 0 16 6 L 15 9 Q 0 4 -15 9 Z', browR: {y: 7, rot: 16}, browL: {y: 7, rot: -16}, eye: E({lid: 0.44, lidB: 0.12, iris: 0.82, dx: -0.3}), angry: 0.25}),
  // menyangkal: senyum paksa lebar, mata terpejam setengah melirik ke atas-samping, keringat
  denial: D({mouth: 'M -24 -2 Q 0 6 24 -2 Q 16 12 0 12 Q -16 12 -24 -2 Z', browR: {y: -8, rot: -6}, browL: {y: -12, rot: 8}, eye: E({lid: 0.55, lidB: 0.2, dx: 0.7, dy: -0.6}), sweat: 0.8, teeth: 1}),
  // kewalahan: mata melotot, alis naik miring, mulut bergelombang terbuka
  overwhelmed: D({mouth: 'M -18 2 Q -9 -6 0 2 Q 9 -6 18 2 Q 12 16 0 14 Q -12 16 -18 2 Z', browR: {y: -14, rot: -16}, browL: {y: -14, rot: 16}, eye: E({lid: 0, iris: 0.55}), sweat: 0.9, jit: 0.3}),
  // ---- ekspresi BARU video suami pengecut ----
  // shifty: mata melirik cepat ke samping (pintu), alis tak simetris, bibir mengatup gelisah
  shifty: D({mouth: 'M -14 4 Q -4 1 4 5 Q 12 8 18 2 Q 10 11 2 9 Q -6 6 -14 8 Z', browR: {y: -2, rot: -8}, browL: {y: 5, rot: 12}, eye: E({lid: 0.32, iris: 0.85, dx: 0.9}), dart: 1, sweat: 0.35}),
  // fake_tired: capek dibuat-buat: mata setengah merem tapi melirik, satu alis naik, mulut lesu miring
  fake_tired: D({mouth: 'M -16 4 Q 0 8 16 2 Q 4 12 -16 8 Z', browR: {y: -12, rot: -6}, browL: {y: 5, rot: 4}, eye: E({lid: 0.58, lidB: 0.05, iris: 0.9, dx: 0.55, dy: 0.1}), sweat: 0.45}),
  // wide_eyed_obsessed: melotot semangat (beringas) ke layar: mata bulat penuh, iris kecil berkilau pink, nyengir, keringat
  wide_eyed_obsessed: D({mouth: 'M -26 -4 Q 0 4 26 -4 Q 20 15 0 16 Q -20 15 -26 -4 Z', browR: {y: -16, rot: 6}, browL: {y: -16, rot: -6}, eye: E({lid: 0, iris: 0.62, dy: 0.25}),
    sparkle: 0.55, sweat: 0.7, jit: 0.4, teeth: 1, blush: 0.5}),
  // numb: mati rasa: mata sayu kosong, alis datar, mulut garis lurus kecil
  numb: D({mouth: 'M -12 4 L 12 4 L 12 7 L -12 7 Z', browR: {y: 3, rot: -2}, browL: {y: 3, rot: 2}, eye: E({lid: 0.46, iris: 0.62, dy: 0.3}), dazed: 0.12}),
  // ---- ekspresi BARU video sebelum tidur ----
  // ngantuk berat: kelopak 2/3 turun, alis kendur, mulut kecil lunglai
  drowsy: D({mouth: 'M -12 4 Q 0 9 12 4 Q 0 12 -12 4 Z', browR: {y: 7, rot: -5}, browL: {y: 7, rot: 5}, eye: E({lid: 0.68, lidB: 0.12, iris: 0.85, dy: 0.35})}),
  // puas-kosong setelah klimaks: tatapan menerawang ke atas, mulut 'o' kecil, pipi merona tipis
  sated_blank: D({mouth: 'M -10 3 C -10 -2 10 -2 10 3 C 10 9 -10 9 -10 3 Z', browR: {y: -3, rot: -3}, browL: {y: -3, rot: 3}, eye: E({lid: 0.46, lidB: 0.18, iris: 0.58, dx: 0.2, dy: -0.25}), blush: 0.45}),
  // frustrasi: alis menukik tak simetris, gigi terkatup, mata menyipit
  frustrated: D({mouth: 'M -22 6 Q -11 -2 0 4 Q 11 -2 22 6 L 20 12 Q 0 6 -20 12 Z', browR: {y: 6, rot: 20}, browL: {y: 2, rot: -14}, eye: E({lid: 0.34, iris: 0.85, dx: -0.2}), angry: 0.3, teeth: 1}),
  // stres: alis naik miring, mulut bergelombang tegang, keringat, gemetar kecil (+ kantung mata di TidurProps)
  stressed: D({mouth: 'M -18 6 Q -6 0 0 5 Q 8 0 18 6 Q 8 10 0 9 Q -8 10 -18 6 Z', browR: {y: -6, rot: -20}, browL: {y: -6, rot: 20}, eye: E({lid: 0.24, iris: 0.78}), sweat: 0.9, jit: 0.15}),
  // melek waspada: mata bulat penuh, iris kecil, alis tinggi, mulut 'o' kecil
  alert_wide_eyed: D({mouth: 'M -8 3 C -8 -3 8 -3 8 3 C 8 9 -8 9 -8 3 Z', browR: {y: -18, rot: -6}, browL: {y: -18, rot: 6}, eye: E({lid: 0, iris: 0.5, lidB: 0}), sweat: 0.3}),
  // kelelahan: kelopak berat, mulut terbuka lunglai, alis turun (+ kantung mata)
  exhausted: D({mouth: 'M -14 0 C -14 -8 14 -8 14 0 C 14 16 -14 16 -14 0 Z', browR: {y: 8, rot: -10}, browL: {y: 8, rot: 10}, eye: E({lid: 0.64, lidB: 0.18, iris: 0.8, dy: 0.5}), sweat: 0.3}),
  // zombie: mata setengah, juling sedikit, mulut menganga, kulit pucat (+ kantung mata gelap)
  zombie: D({mouth: 'M -16 2 C -16 -4 16 -4 16 2 C 16 22 -16 22 -16 2 Z', browR: {y: 4, rot: -2}, browL: {y: 6, rot: 4}, eye: E({lid: 0.5, lidB: 0.2, iris: 0.5, div: 0.6, dy: 0.2}), dazed: 0.25}),
  // ---- ekspresi BARU video promo Stop PMO ----
  // segar habis cuci muka: mata terbuka cerah berkilau tipis, alis naik ringan, senyum kecil lega
  refreshed: D({mouth: 'M -18 0 Q 0 12 18 0 Q 0 9 -18 0 Z', browR: {y: -9, rot: -4}, browL: {y: -9, rot: 4}, eye: E({lid: 0.02, iris: 1.05, dy: -0.1}), sparkle: 0.25, blush: 0.35}),
  // penuh harap (pria): alis naik lembut di tengah, mata berbinar menatap ke atas-depan, senyum kecil tertutup
  hopeful: D({mouth: 'M -16 2 Q 0 10 16 2 Q 0 6 -16 2 Z', browR: {y: -10, rot: -9}, browL: {y: -10, rot: 9}, eye: E({lid: 0.05, iris: 1.1, dy: -0.5}), sparkle: 0.4, blush: 0.25}),
  // ---- ekspresi BARU video suami emosian ----
  // manis palsu: senyum lebar gigi rapat, mata menyipit tapi alis tegang menukik, lirik ke samping, keringat tipis
  fake_sweet: D({mouth: 'M -28 -4 Q 0 4 28 -4 Q 22 16 0 17 Q -22 16 -28 -4 Z', browR: {y: 3, rot: 10}, browL: {y: 3, rot: -10}, eye: E({lid: 0.48, lidB: 0.3, dx: 0.55}), teeth: 1, sweat: 0.35}),
  // menuduh: dagu maju, mulut terbuka miring, alis menukik tajam, mata melotot ke samping
  accusing: D({mouth: 'M -22 -4 Q 0 -8 24 -6 L 18 14 Q 0 10 -18 12 Z', browR: {y: 8, rot: 24}, browL: {y: 4, rot: -18}, eye: E({lid: 0.18, iris: 0.7, dx: 0.6}), angry: 0.6, teeth: 1}),
  crying: D({mouth: M.crying, browR: {y: -6, rot: -22}, browL: {y: -6, rot: 22}, eye: E({lid: 0.55, lidB: 0.25, dy: 0.3}), tears: 1}),
  // ---- ekspresi BARU video calon suami ----
  // sopan palsu: senyum bibir rapat lebar tapi mata tidak ikut tersenyum, alis sedikit naik, lirik ke samping, keringat tipis
  polite_fake: D({mouth: 'M -25 0 Q 0 9 25 0 Q 0 13 -25 0 Z', browR: {y: -7, rot: -5}, browL: {y: -7, rot: 5}, eye: E({lid: 0.16, iris: 0.9, dx: 0.4}), sweat: 0.35, blush: 0.2}),
  // ngambek: bibir manyun, alis menukik ke dalam, mata setengah melirik menjauh, pipi merah
  sulking: D({mouth: 'M -12 6 Q -6 -2 0 2 Q 6 -2 12 6 Q 0 15 -12 6 Z', browR: {y: 4, rot: 16}, browL: {y: 4, rot: -16}, eye: E({lid: 0.42, dx: -0.75, dy: 0.2}), blush: 0.5, angry: 0.25}),
  // absen: pikiran di tempat lain, mata menerawang ke atas-samping, kelopak setengah, mulut terbuka kecil
  absent: D({mouth: 'M -7 3 C -7 -2 7 -2 7 3 C 7 8 -7 8 -7 3 Z', browR: {y: -2, rot: 0}, browL: {y: -4, rot: 2}, eye: E({lid: 0.36, iris: 0.8, dx: 0.8, dy: -0.55})}),
  // sakau gemetar: mata melebar iris kecil, gigi gemeletuk, alis cemas, keringat dingin, wajah bergetar
  sakau_shaking: D({mouth: 'M -20 2 L -14 -3 L -7 3 L 0 -3 L 7 3 L 14 -3 L 20 2 L 18 9 L -18 9 Z', browR: {y: -8, rot: -18}, browL: {y: -8, rot: 18},
    eye: E({lid: 0.04, iris: 0.55}), sweat: 1, jit: 1, dart: 0.6, teeth: 1}),
  // ---- seribu adegan (BARU) ----
  // malu & bengong sendirian: mulut kecil terbuka, alis naik tipis, mata menatap kosong ke bawah-samping, rona malu
  stunned_alone: D({mouth: 'M -9 2 C -9 -6 9 -6 9 2 C 9 10 -9 10 -9 2 Z', browR: {y: -9, rot: -8}, browL: {y: -6, rot: 6}, eye: E({lid: 0.26, iris: 0.82, dx: -0.4, dy: 0.5}), blush: 0.6}),
  // ngeri: mata membelalak iris kecil, mulut menyeringai turun, alis naik ke tengah, keringat
  horrified: D({mouth: 'M -22 8 Q -12 -6 0 -4 Q 12 -6 22 8 Q 12 18 0 16 Q -12 18 -22 8 Z', browR: {y: -14, rot: -20}, browL: {y: -14, rot: 20}, eye: E({lid: 0, iris: 0.5}), sweat: 0.8, teeth: 1}),
  // malu & khawatir: alis naik ke tengah, mata melirik bawah menjauh, mulut bergelombang, rona + keringat
  ashamed_worried: D({mouth: 'M -18 6 Q -9 0 0 5 Q 9 10 18 4 Q 9 12 0 10 Q -9 5 -18 9 Z', browR: {y: -7, rot: -17}, browL: {y: -7, rot: 17}, eye: E({lid: 0.3, iris: 0.86, dx: -0.6, dy: 0.6}), blush: 0.75, sweat: 0.6}),
  // membeku kosong: kelopak setengah, iris lurus, mulut garis datar kecil
  frozen_blank: D({mouth: 'M -14 3 Q 0 1 14 3 Q 0 6 -14 3 Z', browR: {y: -1, rot: 0}, browL: {y: -1, rot: 0}, eye: E({lid: 0.34, iris: 0.78, dy: 0.15})}),
  // teriak murka: mulut terbuka lebar persegi, alis turun tajam, rona marah
  yelling_furious: D({mouth: 'M -24 -6 Q 0 -14 24 -6 L 20 22 Q 0 30 -20 22 Z', browR: {y: 8, rot: 26}, browL: {y: 8, rot: -26}, eye: E({lid: 0.3, iris: 0.72}), angry: 1, teeth: 1}),
  // ---- diguyur dopamin (BARU) ----
  // diam-diam: senyum tipis miring, mata melirik bawah-samping, alis kanan turun
  sneaky_peek: D({mouth: 'M -13 3 Q 2 6 15 -4 Q 4 10 -13 6 Z', browR: {y: 3, rot: 12}, browL: {y: -4, rot: 2}, eye: E({lid: 0.42, dx: 0.6, dy: 0.5}), blush: 0.35}),
  // nyengir merasa bersalah tapi keenakan: senyum lebar bergigi, alis naik ke tengah, mata menyipit melirik, rona
  guilty_grin: D({mouth: 'M -27 -3 Q 0 6 27 -6 Q 21 18 0 19 Q -21 17 -27 -3 Z', browR: {y: -5, rot: -12}, browL: {y: -5, rot: 12}, eye: E({lid: 0.42, lidB: 0.28, dx: -0.5}),
    blush: 0.85, teeth: 1, sweat: 0.25}),
  // mabuk kepayang basah kuyup: kelopak berat, senyum melongo, rona merah, sedikit linglung
  drenched_bliss: D({mouth: 'M -20 0 Q 0 6 20 0 Q 14 19 0 20 Q -14 19 -20 0 Z', browR: {y: -10, rot: -6}, browL: {y: -10, rot: 6}, eye: E({lid: 0.6, lidB: 0.2, iris: 0.9, dy: -0.3}),
    blush: 0.9, dazed: 0.3}),
  // heran "apa?": satu alis naik tinggi, mulut bulat kecil miring, mata terbuka
  puzzled_what: D({mouth: 'M -10 4 C -10 -6 12 -6 12 4 C 12 12 -10 12 -10 4 Z', browR: {y: 4, rot: 10}, browL: {y: -17, rot: -4}, eye: E({lid: 0.04, iris: 0.9, dx: 0.1})}),
  // lemas berat: kelopak sangat berat, mulut kendur terbuka, alis turun
  heavy_limp: D({mouth: 'M -14 4 Q 0 2 14 4 Q 0 15 -14 4 Z', browR: {y: 6, rot: -8}, browL: {y: 6, rot: 8}, eye: E({lid: 0.7, iris: 0.8, dy: 0.4})}),
  // menerawang jauh: iris mengecil menatap jauh ke atas, kelopak setengah, mulut sedikit terbuka
  far_gaze: D({mouth: 'M -8 3 Q 0 1 8 3 Q 0 9 -8 3 Z', browR: {y: -3, rot: -4}, browL: {y: -3, rot: 4}, eye: E({lid: 0.3, iris: 0.6, dx: 0.15, dy: -0.4}), dazed: 0.2}),
  // lemot loading: mata sedikit juling tak fokus, alis naik tak sinkron, mulut bergelombang
  slow_loading: D({mouth: 'M -13 2 Q -5 -2 3 2 Q 10 5 14 1 Q 7 10 -13 6 Z', browR: {y: -10, rot: -2}, browL: {y: -4, rot: 7}, eye: E({lid: 0.42, iris: 0.72, div: 0.6})}),
  // ---- sejak remaja (BARU) ----
  // cemas teriris: alis naik ke tengah, mata turun, bibir digigit bergelombang
  torn_anxious: D({mouth: 'M -17 7 Q -9 0 -2 5 Q 7 10 17 3 Q 9 12 -1 10 Q -10 6 -17 10 Z', browR: {y: -9, rot: -21}, browL: {y: -9, rot: 21}, eye: E({lid: 0.2, iris: 0.82}), sweat: 0.7}),
  // bingung di cermin: satu alis turun satu naik, mulut miring tertutup
  mirror_puzzled: D({mouth: 'M -15 5 Q -2 0 14 -2 Q 6 7 -15 9 Z', browR: {y: 5, rot: 13}, browL: {y: -14, rot: -7}, eye: E({lid: 0.12, iris: 0.92})}),
  // penasaran terpukau: mata bulat, mulut o kecil tersenyum
  bright_curious: D({mouth: 'M -11 0 C -9 -7 9 -7 11 0 C 9 13 -9 13 -11 0 Z', browR: {y: -12, rot: -3}, browL: {y: -15, rot: 4}, eye: E({lid: 0, iris: 1.12}), sparkle: 0.25}),
  // kewalahan menahan: gigi rapat, mata menyipit, alis tegang, keringat
  overpowered: D({mouth: 'M -25 -3 Q 0 -8 25 -3 L 22 13 Q 0 18 -22 13 Z', browR: {y: 3, rot: -15}, browL: {y: 3, rot: 15}, eye: E({lid: 0.34, lidB: 0.3, iris: 0.8}), sweat: 1, panic: 0.6, teeth: 1}),
  // menganga ke atas: mulut jatuh lonjong, mata melebar
  jaw_drop: D({mouth: 'M -14 -2 C -15 -16 15 -16 14 -2 C 17 32 -17 32 -14 -2 Z', browR: {y: -18, rot: -8}, browL: {y: -18, rot: 8}, eye: E({lid: 0, iris: 0.7})}),
  // hambar: kelopak turun, bibir datar serong
  tasteless: D({mouth: 'M -13 4 Q 0 1 13 5 Q 0 9 -13 8 Z', browR: {y: 7, rot: 0}, browL: {y: 7, rot: 0}, eye: E({lid: 0.52, lidB: 0.06, iris: 0.86})}),
  // rakus terpaku: senyum lebar tegang, iris besar berkilau
  greedy_hooked: D({mouth: 'M -25 -5 Q 0 3 25 -7 Q 20 15 0 16 Q -20 15 -25 -5 Z', browR: {y: -9, rot: 8}, browL: {y: -9, rot: -8}, eye: E({lid: 0.06, iris: 1.24}), sparkle: 0.7, teeth: 1, sweat: 0.4}),
  // lega yang nanggung: mulut ditarik ke samping, alis kecewa
  small_letdown: D({mouth: 'M -15 7 Q -2 1 12 1 Q 16 3 13 6 Q 0 6 -15 11 Z', browR: {y: -2, rot: -13}, browL: {y: -5, rot: 15}, eye: E({lid: 0.36})}),
  // takjub hangat: senyum terbuka kecil, mata berbinar
  awe_glow: D({mouth: 'M -19 -3 Q 0 3 19 -3 Q 15 17 0 18 Q -15 17 -19 -3 Z', browR: {y: -15, rot: -7}, browL: {y: -15, rot: 7}, eye: E({lid: 0, iris: 1.14}), sparkle: 0.55, blush: 0.4}),
  // waspada: alis rendah, mata terbuka, bibir rapat
  wary_scan: D({mouth: 'M -14 3 Q 0 -1 14 3 Q 0 7 -14 6 Z', browR: {y: 1, rot: 11}, browL: {y: 1, rot: -11}, eye: E({lid: 0.08, iris: 0.72}), sweat: 0.5}),
  // tersetrum: mulut zigzag lebar, iris titik, rambut acak
  zapped: D({mouth: 'M -24 2 L -14 -8 L -5 1 L 5 -9 L 14 1 L 24 -7 L 22 15 L 12 8 L 4 17 L -5 9 L -14 17 L -22 10 Z', browR: {y: -17, rot: -16}, browL: {y: -17, rot: 16}, eye: E({lid: 0, iris: 0.42}), messy: 1, jit: 0.8}),
  // kosong melongo: iris mengecil lurus ke depan, mulut kendur
  vacant_stare: D({mouth: 'M -9 1 C -9 -5 9 -5 9 1 C 9 13 -9 13 -9 1 Z', browR: {y: -5, rot: -3}, browL: {y: -5, rot: 3}, eye: E({lid: 0.1, iris: 0.55})}),
  // kesal geregetan: gigi rapat miring, alis tajam
  annoyed_grit: D({mouth: 'M -21 0 Q 0 -8 21 -5 L 19 9 Q 0 8 -19 12 Z', browR: {y: 7, rot: 19}, browL: {y: 5, rot: -21}, eye: E({lid: 0.32, iris: 0.86}), teeth: 1, angry: 0.35}),
  // pusing berat: kelopak tak sama, mulut meringis
  dizzy_heavy: D({mouth: 'M -18 6 Q -9 -4 0 3 Q 9 10 18 0 Q 12 13 0 12 Q -11 11 -18 10 Z', browR: {y: 2, rot: -17}, browL: {y: -4, rot: 17}, eye: E({lid: 0.46, iris: 0.74, div: 0.5}), sweat: 0.5, dazed: 0.35}),
  // setuju kalem: senyum tertutup, kelopak sedikit turun
  agree_soft: D({mouth: 'M -16 0 Q 0 8 16 0 Q 0 12 -16 0 Z', browR: {y: -4, rot: -2}, browL: {y: -4, rot: 2}, eye: E({lid: 0.3, lidB: 0.2})}),
};

const interpCache = new Map<string, (t: number) => string>();
const morph = (a: string, b: string, t: number) => {
  if (a === b || t >= 1) return b;
  if (t <= 0) return a;
  const k = a + '|' + b;
  let f = interpCache.get(k);
  if (!f) {
    f = fInterp(a, b, {maxSegmentLength: 3});
    interpCache.set(k, f);
  }
  return f(t);
};

/* -------- keyframe helpers: prop bisa string atau [[frame, value], ...] -------- */
export type KF<T> = T | Array<[number, T]>;
const toList = <T,>(v: KF<T>): Array<[number, T]> =>
  Array.isArray(v) ? (v as Array<[number, T]>) : [[-1000, v as T]];
const activeKF = <T,>(v: KF<T>, f: number) => {
  const l = toList(v);
  let i = 0;
  for (let k = 0; k < l.length; k++) if (f >= l[k][0]) i = k;
  return {cur: l[i][1], prev: l[Math.max(0, i - 1)][1], at: l[i][0], first: i === 0};
};

const lerpLimb = (a: Limb, b: Limb, t: number): Limb => ({a: lerp(a.a, b.a, t), b: lerp(a.b, b.b, t)});
const lerpPose = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Record<string, unknown>;
  for (const k of Object.keys(a) as (keyof Pose)[]) {
    const va = a[k];
    const vb = b[k];
    o[k] = typeof va === 'number' ? lerp(va, vb as number, t) : lerpLimb(va as Limb, vb as Limb, t);
  }
  return o as Pose;
};
const lerpExpr = (a: ExprDef, b: ExprDef, t: number): ExprDef => ({
  mouth: morph(a.mouth, b.mouth, t),
  browR: {y: lerp(a.browR.y, b.browR.y, t), rot: lerp(a.browR.rot, b.browR.rot, t)},
  browL: {y: lerp(a.browL.y, b.browL.y, t), rot: lerp(a.browL.rot, b.browL.rot, t)},
  eye: {
    lid: lerp(a.eye.lid, b.eye.lid, t), lidB: lerp(a.eye.lidB, b.eye.lidB, t),
    iris: lerp(a.eye.iris, b.eye.iris, t), dx: lerp(a.eye.dx, b.eye.dx, t),
    dy: lerp(a.eye.dy, b.eye.dy, t), div: lerp(a.eye.div, b.eye.div, t),
  },
  tears: lerp(a.tears, b.tears, t), sweat: lerp(a.sweat, b.sweat, t), blush: lerp(a.blush, b.blush, t),
  angry: lerp(a.angry, b.angry, t), dazed: lerp(a.dazed, b.dazed, t), teeth: lerp(a.teeth, b.teeth, t),
  sparkle: lerp(a.sparkle, b.sparkle, t), panic: lerp(a.panic, b.panic, t), spiral: lerp(a.spiral, b.spiral, t),
  jit: lerp(a.jit, b.jit, t), dart: lerp(a.dart, b.dart, t), messy: lerp(a.messy, b.messy, t), load: lerp(a.load, b.load, t),
});

const rad = (d: number) => (d * Math.PI) / 180;
// arah dari sudut: 0 = ke bawah, +90 = ke kanan layar
const dir = (deg: number) => [Math.sin(rad(deg)), Math.cos(rad(deg))];

/* ---------------- lip-sync ---------------- */
const TALK = [
  'M -12 0 C -12 -5 12 -5 12 0 C 12 6 -12 6 -12 0 Z',
  'M -15 -1 C -15 -9 15 -9 15 -1 C 15 12 -15 12 -15 -1 Z',
  'M -17 -2 C -17 -13 17 -13 17 -2 C 17 20 -17 20 -17 -2 Z',
];

const useMouthOpen = (talking: boolean) => {
  const frame = useCurrentFrame();
  const off = useContext(OffsetContext);
  const {fps} = useVideoConfig();
  // video ini: karakter TIDAK berbicara (narasi VO) -> tanpa lip-sync, audio tidak dimuat
  const audio = null as ReturnType<typeof useAudioData>;
  if (!talking || !audio) return 0;
  const abs = frame + off;
  const v = visualizeAudio({fps, frame: abs, audioData: audio, numberOfSamples: 32});
  const amp = (v[1] + v[2] + v[3] + v[4] + v[5] + v[6]) / 6;
  return amp; // 0..~1
};

/* ---------------- kostum ---------------- */
// bomber = jaket bomber navy (default); groom = jas pengantin (charcoal, kemeja putih, dasi kupu-kupu, bunga di saku)
export type Outfit = 'bomber' | 'groom' | 'koko' | 'homewear' | 'tee' | 'tee30' | 'jacket30' | 'bare30' | 'batik' | 'henley' | 'nightjacket' | 'rollshirt';
const OUT = {
  bomber: {j0: C.navyLight, j1: C.navy, j2: C.navyDark, arm: C.navy, armHi: C.navyLight, cuff: C.navyLight, pants: C.chino, pantsLine: C.navyDark, shoe: C.navyDark, sole: C.cream},
  koko: {j0: '#FFFFFF', j1: '#F1EEE7', j2: '#D6D1C6', arm: '#F4F1EA', armHi: '#FFFFFF', cuff: '#E4DFD4', pants: '#E9E5DC', pantsLine: '#C9C3B6', shoe: '#2A2A30', sole: '#3A3A42'},
  // sebelum tidur: hoodie rumahan navy + celana training navy bergaris + kaus kaki abu
  homewear: {j0: '#33437A', j1: '#233160', j2: '#141C38', arm: '#26346A', armHi: '#3E5090', cuff: '#2E3E74', pants: '#1B2240', pantsLine: '#0E1328', shoe: '#9AA0AE', sole: '#7C8292'},
  // suami emosian: kaos rumahan abu tua lengan pendek + celana training hitam (garis samping abu) + kaus kaki gelap
  tee: {j0: '#646A76', j1: '#4B505B', j2: '#30343C', arm: '#4B505B', armHi: '#6E7480', cuff: C.skin, pants: '#17181D', pantsLine: '#050609', shoe: '#30333B', sole: '#1E2026'},
  // 30 hari v3: kaos rumah abu MUDA (kerah ringer abu tua + saku dada) + celana training gelap 2 garis putih + kaus kaki gelap
  tee30: {j0: '#DCE0E7', j1: '#C2C7D0', j2: '#8E949F', arm: '#C6CBD4', armHi: '#EEF0F4', cuff: C.skin, pants: '#22252D', pantsLine: '#0C0E12', shoe: '#2B2E36', sole: '#1A1C22'},
  // 30 hari v3 luar ruangan: jaket olahraga zip hijau-petrol (garis putih di lengan, kerah berdiri) + celana training + sneakers putih
  jacket30: {j0: '#2F6B78', j1: '#1F4E5A', j2: '#123540', arm: '#1F4E5A', armHi: '#3D8494', cuff: '#123540', pants: '#22252D', pantsLine: '#0C0E12', shoe: '#E9ECF2', sole: '#9AA0AC'},
  // 30 hari v3 pantai: kaos abu muda + celana training digulung, TANPA alas kaki
  bare30: {j0: '#DCE0E7', j1: '#C2C7D0', j2: '#8E949F', arm: '#C6CBD4', armHi: '#EEF0F4', cuff: C.skin, pants: '#22252D', pantsLine: '#0C0E12', shoe: C.skin, sole: C.skinShade},
  // calon suami: kemeja BATIK lengan panjang dominan navy (motif parang + kawung emas-biru) + celana bahan navy + sepatu pantofel hitam
  batik: {j0: '#34437C', j1: '#24305C', j2: '#151C38', arm: '#24305C', armHi: '#3E5092', cuff: '#2E3C70', pants: '#1A2140', pantsLine: '#0C1024', shoe: '#17120F', sole: '#2E2622'},
  // calon suami di rumah: kaos HENLEY lengan panjang navy #1F2747 (kerah rib, 3 kancing) + celana training navy + kaus kaki abu
  henley: {j0: '#2C3866', j1: '#1F2747', j2: '#131A33', arm: '#1F2747', armHi: '#34437A', cuff: '#2A3560', pants: '#1B2240', pantsLine: '#0E1328', shoe: '#9AA0AE', sole: '#7C8292'},
  // seribu adegan: jaket windbreaker NAVY #1F2747 (kerah berdiri, ritsleting, saku tutup, list reflektif tipis) + celana navy + sneakers gelap
  nightjacket: {j0: '#2C3766', j1: '#1F2747', j2: '#131932', arm: '#1F2747', armHi: '#33407A', cuff: '#28325E', pants: '#1D2446', pantsLine: '#0D1228', shoe: '#1C1F28', sole: '#B9BEC9'},
  // diguyur dopamin: KEMEJA berkerah NAVY #1F2747 lengan panjang DIGULUNG sampai bawah siku (lengan bawah kulit) + celana bahan gelap + sepatu kulit cokelat tua
  rollshirt: {j0: '#2E3A6C', j1: '#1F2747', j2: '#121831', arm: '#1F2747', armHi: '#3A4A86', cuff: C.skin, pants: '#1A1C24', pantsLine: '#08090D', shoe: '#2E231D', sole: '#6B5A4C'},
  groom: {j0: '#4A4F63', j1: '#2B2F40', j2: '#181B26', arm: '#2B2F40', armHi: '#4A4F63', cuff: '#F4F1EA', pants: '#242838', pantsLine: '#12141C', shoe: '#14161E', sole: '#2A2D38'},
};

/* ---------------- komponen ---------------- */
export type CharacterProps = {
  propKPrev?: number; // propK terakhir pose sebelumnya (crossfade gerak khas)
  propK?: number; // progres props (-1 = sembunyikan props utama, mis. rumah kartu)
  noProps?: boolean; // sembunyikan props pose (dipakai bila scene menggambar props-nya sendiri)
  x?: number; y?: number; scale?: number;
  expression?: KF<Expression>;
  pose?: KF<PoseName>;
  lookAt?: {x: number; y: number};
  talking?: boolean;
  rim?: boolean;
  rimColor?: string;
  blinkSeed?: number;
  walkSpeed?: number;
  phoneColor?: string;
  hideHead?: boolean;
  id?: string;
  rimColor2?: string;
  chains?: number; // jumlah lilitan rantai yang masih utuh (0..3)
  noShadow?: boolean; // tanpa bayangan lantai (mis. still green screen)
  outfit?: Outfit;
  slamPhase?: number; // klip: geser fase siklus gebrak meja (dtk) supaya hentakan jatuh di beat
  noFurn?: boolean; // sembunyikan furnitur pose (kursi/kasur/meja) tapi barang di tangan tetap
  // seribu adegan: SILUET ala referensi — badan digelapkan (sil 0..1), sisi yang kena cahaya tetap kebaca (navy + kulit), rim light oranye hangat
  // di tepi arah cahaya + rim biru dingin tipis di sisi berlawanan. light = vektor arah ke sumber cahaya (koordinat layar, mis. {x:-0.5,y:-0.85}).
  sil?: number; light?: {x: number; y: number}; silRim?: string; silCold?: string; silLit?: number;
};

export const Character: React.FC<CharacterProps> = ({
  x = 540, y = 1500, scale = 1, expression = 'neutral', pose = 'standing_relaxed',
  lookAt = {x: 0, y: 0}, talking = false, rim = false, rimColor = '#FFF4E0', blinkSeed = 1,
  walkSpeed = 1, phoneColor = C.red2, id = 'c', rimColor2 = '#FFB23F', chains = 0, outfit = 'bomber', noShadow = false, noProps = false, propK = 0, propKPrev,
  slamPhase = 0, noFurn = false, sil = 0, light = {x: -0.5, y: -0.85}, silRim = '#FF9A4A', silCold = '#7FB2FF', silLit = 1,
}) => {
  const O = OUT[outfit];
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const amp = useMouthOpen(talking);

  // ----- pose tween: overlap/follow-through per kelompok (badan -> lengan -> kepala, makin telat) -----
  const poseAt = (fr: number) => {
    const pk = activeKF(pose, fr);
    const k = fr - pk.at;
    const antic = pk.first ? 0 : k >= 0 && k < 6 ? Math.sin((k / 6) * Math.PI) * 0.1 : 0; // anticipation
    const sp = (delay: number, stiffness: number, damping: number) =>
      pk.first ? 1 : spring({frame: fr - pk.at - delay, fps, config: {damping, stiffness, mass: 0.7}}) - antic;
    const A = POSES[pk.prev], B = POSES[pk.cur];
    const Pb = lerpPose(A, B, sp(0, 170, 15));
    const Pa = lerpPose(A, B, sp(2, 120, 11));
    const Ph = lerpPose(A, B, sp(3, 105, 10));
    return {
      ...Pb, armR: Pa.armR, armL: Pa.armL, pointL: Pa.pointL, holdPhoneL: Pa.holdPhoneL, tap: Pa.tap, tremble: Pa.tremble,
      strum: Pa.strum, curl: Pa.curl, snip: Pa.snip, struggle: Pb.struggle, dice: Pa.dice, shades: Ph.shades, behind: Pa.behind, puff: Ph.puff, capeFall: lerpPose(A, B, sp(4, 40, 9)).capeFall, sleep: Ph.sleep,
      headTilt: Ph.headTilt, headDY: Ph.headDY, pitch: Ph.pitch, turn: Ph.turn, whistle: Ph.whistle, yawn: Ph.yawn, cur: pk.cur,
    };
  };
  const P = poseAt(frame);
  const Plag = poseAt(frame - 4); // rambut telat ngikut kepala
  const pk = activeKF(pose, frame);

  // ----- expression morph 7 frame -----
  const ek = activeKF(expression, frame);
  const et0 = ek.first ? 1 : clamp((frame - ek.at) / 7);
  const et = et0 * et0 * (3 - 2 * et0);
  const X = lerpExpr(EXPR[ek.prev], EXPR[ek.cur], et);

  // ----- idle -----
  const t = frame / fps;
  const breathe = Math.sin(t * 2 * Math.PI * 0.28);
  const bob = Math.sin(t * 2 * Math.PI * 0.5 + 1) * 2;

  // weight shift + mikro-gestur (selalu jalan, karakter tidak pernah diam total)
  const still = 1 - Math.min(1, P.walk + P.run);
  const wsh = Math.sin(t * 2 * Math.PI * 0.23 + blinkSeed) * still;
  const micro = (k: number) => Math.sin(t * (1.1 + k * 0.37) + k * 2.1) + 0.5 * Math.sin(t * (2.3 + k * 0.5) + k);
  P.armR = {a: P.armR.a + micro(1) * 2.2, b: P.armR.b + micro(2) * 3 + P.tremble * Math.sin(t * 38) * 4};
  P.armL = {a: P.armL.a + micro(3) * 2.2, b: P.armL.b + micro(4) * 3 + P.tap * (Math.sin(t * 2 * Math.PI * 3.2) > 0 ? -7 : 2)};
  P.lean += wsh * 1.3 + P.jitter * Math.sin(t * 31) * 1.5 + P.struggle * (Math.sin(t * 2 * Math.PI * 2.6) * 5 + Math.sin(t * 17) * 1.2);
  P.shoulder += P.struggle * Math.max(0, Math.sin(t * 2 * Math.PI * 2.6 + 1)) * 0.5;
  P.headTilt += P.struggle * Math.sin(t * 2 * Math.PI * 2.6 + 0.6) * 4;
  P.armL = {a: P.armL.a + P.strum * Math.sin(t * 2 * Math.PI * 2.2) * 8, b: P.armL.b + P.strum * Math.sin(t * 2 * Math.PI * 2.2) * 6};
  P.armR = {a: P.armR.a, b: P.armR.b + P.curl * (Math.sin(t * 2 * Math.PI * 0.8) * 45 + 45)};
  P.armR = {a: P.armR.a, b: P.armR.b + P.scratch * Math.sin(t * 2 * Math.PI * 4.2) * 16};
  P.armL = {a: P.armL.a + P.bounce * Math.sin(t * 2 * Math.PI * 1.4) * 18, b: P.armL.b - P.bounce * Math.max(0, Math.sin(t * 2 * Math.PI * 1.4)) * 30};
  P.legL = {a: P.legL.a + P.footTap * Math.max(0, Math.sin(t * 2 * Math.PI * 3.2)) * 9, b: P.legL.b - P.footTap * Math.max(0, Math.sin(t * 2 * Math.PI * 3.2)) * 8};
  P.legR = {a: P.legR.a + wsh * 2 * still, b: P.legR.b};
  P.legL = {a: P.legL.a - wsh * 2 * still, b: P.legL.b};
  // ---- gerak sekunder pose nikah ----
  P.lean += P.wobble * (Math.sin(t * 2 * Math.PI * 0.55) * 6 + Math.sin(t * 2 * Math.PI * 1.3) * 2);
  P.turn += P.swing * Math.sin(t * 2 * Math.PI * 0.42) * 0.62;
  P.headTilt += P.nod * Math.abs(Math.sin(t * 2 * Math.PI * 1.05)) * 5 + P.swing * Math.sin(t * 2 * Math.PI * 0.42) * 4;
  P.pitch += P.nod * Math.abs(Math.sin(t * 2 * Math.PI * 1.05)) * 0.12;
  P.armR = {a: P.armR.a + P.pump * Math.sin(t * 2 * Math.PI * 1.6) * 6, b: P.armR.b + P.pump * Math.sin(t * 2 * Math.PI * 1.6) * 8};
  if (P.slam > 0.01) { // klip: gebrak meja — angkat (0..0,8) lalu hentak (0,8..0,86), diam sebentar
    const c = ((t + slamPhase) / 1.6) % 1;
    const lift = c < 0.8 ? Math.sin((c / 0.8) * Math.PI / 2) : Math.max(0, 1 - (c - 0.8) / 0.06);
    P.armR = {a: P.armR.a + P.slam * lift * 34, b: P.armR.b - P.slam * lift * 40};
    P.armL = {a: P.armL.a + P.slam * lift * 34, b: P.armL.b - P.slam * lift * 40};
    P.lean -= P.slam * lift * 4; P.shoulder += P.slam * lift * 0.4;
  }
  { // siklus lempar 1,2 dtk: tarik ke belakang (0-0,45) lalu ayun ke depan cepat
    const c = (t / 1.2) % 1, sw2 = c < 0.45 ? c / 0.45 : 1 - (c - 0.45) / 0.55;
    P.armL = {a: P.armL.a - P.throwArm * (1 - sw2) * 52, b: P.armL.b - P.throwArm * (1 - sw2) * 70};
    P.lean += P.throwArm * (1 - sw2) * 5;
  }
  { const c = (t / 1.6) % 1, k = c < 0.25 ? c / 0.25 : 1; P.armL = {a: P.armL.a + P.push * (k - 1) * 30, b: P.armL.b - P.push * (1 - k) * 40}; }
  // ---- gerak sekunder pose SEBELUM TIDUR ----
  let lidAdd = 0, breathK = 1;
  if (P.doze > 0.01) { // kepala jatuh pelan 2,2 dtk lalu tersentak bangun 0,35 dtk
    const c = (t / 2.6) % 1, drop = c < 0.86 ? Math.pow(c / 0.86, 1.6) : 1 - (c - 0.86) / 0.14;
    P.pitch += P.doze * drop * 0.5; P.headDY += P.doze * drop * 16; P.headTilt += P.doze * drop * 7; lidAdd = P.doze * drop * 0.32;
  }
  if (P.toss > 0.01) { // guling: depan (0-0,5) <-> punggung (0,5-1), tiap balik badan terangkat & berputar sedikit
    const c = (t / 1.9) % 1, flip = Math.max(0, 1 - Math.min(Math.abs(c - 0.5), Math.abs(c), Math.abs(c - 1)) / 0.09);
    P.back = c > 0.5 ? P.toss : 0; P.roll += P.toss * Math.sin(c * Math.PI * 4) * 6; P.liftY -= P.toss * flip * 26;
    P.armL = {a: P.armL.a + flip * 30, b: P.armL.b}; P.legL = {a: P.legL.a + flip * 20, b: P.legL.b - flip * 20};
  }
  if (P.rub > 0.01) { const w = t * 2 * Math.PI * 1.8; P.armR = {a: P.armR.a + Math.sin(w) * 4 * P.rub, b: P.armR.b + Math.cos(w) * 7 * P.rub}; P.armL = {a: P.armL.a + Math.sin(w + 1) * 4 * P.rub, b: P.armL.b + Math.cos(w + 1) * 7 * P.rub}; }
  if (P.rollSh > 0.01) { const w = t * 2 * Math.PI * 0.8; P.shoulder += P.rollSh * (Math.sin(w) * 0.45 + 0.25); P.headTilt += P.rollSh * Math.sin(w + 0.8) * 6;
    P.armR = {a: P.armR.a, b: P.armR.b + P.rollSh * Math.sin(t * 2 * Math.PI * 2.6) * 7}; }
  if (P.hammer > 0.01) { // angkat pelan (0-0,62) -> pukul cepat (0,62-0,7) -> tahan -> balik
    const c = (t / 0.95) % 1, k = c < 0.62 ? 0 : c < 0.7 ? (c - 0.62) / 0.08 : c < 0.8 ? 1 : 1 - (c - 0.8) / 0.2;
    P.armR = lerpLimb(P.armR, HAMMER_HIT, k * P.hammer); P.lean += k * P.hammer * 2;
  }
  if (P.bigBreath > 0.01) breathK = 1 + P.bigBreath * 5;
  if (P.melt > 0.01) { const w = Math.sin(t * 0.9); P.armR = {a: P.armR.a + w * 5 * P.melt, b: P.armR.b + w * 4 * P.melt}; P.legR = {a: P.legR.a + w * 2 * P.melt, b: P.legR.b}; }
  if (P.scroll > 0.01) { const c = (t / 0.55) % 1; P.armR = {a: P.armR.a, b: P.armR.b - P.scroll * (c < 0.18 ? Math.sin((c / 0.18) * Math.PI) * 6 : 0)}; }
  if (P.tug > 0.01) { const c = (t / 1.3) % 1, y = c < 0.12 ? Math.sin((c / 0.12) * Math.PI) : 0; P.armL = {a: P.armL.a - y * 10 * P.tug, b: P.armL.b - y * 26 * P.tug}; P.lean -= y * 3 * P.tug; }
  if (P.scribble > 0.01) { const w = t * 2 * Math.PI * 3.2; P.armR = {a: P.armR.a + Math.sin(w) * 3 * P.scribble, b: P.armR.b + Math.cos(w * 0.5) * 5 * P.scribble}; }
  if (P.swipe > 0.01) { const c = (t / 0.9) % 1, k = c < 0.35 ? Math.sin((c / 0.35) * Math.PI) : 0; P.armR = {a: P.armR.a - k * 8 * P.swipe, b: P.armR.b + k * 14 * P.swipe}; }
  if (P.tapR > 0.01) { P.armR = {a: P.armR.a, b: P.armR.b + P.tapR * (Math.sin(t * 2 * Math.PI * 2.4) > 0.3 ? -8 : 2)}; }
  // ---- gerak sekunder pose SUAMI EMOSIAN ----
  if (P.fling > 0.01) {
    const W = EM_WIND[pk.cur as string] ?? EM_WIND[pk.prev as string];
    const kk = clamp(propK < 0 ? 0 : propK), r = kk < 0.4 ? 0 : kk < 0.55 ? (kk - 0.4) / 0.15 : 1, e = r * r * (3 - 2 * r);
    const rel = 1 - P.fling * (1 - e);
    if (W?.R) P.armR = lerpLimb(W.R, P.armR, rel);
    if (W?.L) P.armL = lerpLimb(W.L, P.armL, rel);
    P.lean *= 0.4 + 0.6 * rel;
  }
  if (P.drum > 0.01) { const c = (t * 5.2) % 1; P.armL = {a: P.armL.a, b: P.armL.b + P.drum * (c < 0.3 ? -6 : 1.5)}; }
  if (P.yell > 0.01) { const c = (t / 0.7) % 1; P.headTilt += P.yell * (c < 0.15 ? -5 : 0); P.lean += P.yell * Math.sin(t * 23) * 0.6; }
  if (P.waveL > 0.01) { const w = Math.sin(t * 2 * Math.PI * 1.9); P.armL = {a: P.armL.a + w * 9 * P.waveL, b: P.armL.b + w * 14 * P.waveL}; }
  if (P.typeFast > 0.01) { const w = t * 2 * Math.PI * 6.5; P.armR = {a: P.armR.a, b: P.armR.b + Math.sin(w) * 4 * P.typeFast}; P.armL = {a: P.armL.a, b: P.armL.b + Math.sin(w + 2.1) * 4 * P.typeFast}; }

  // ---- gerak sekunder pose 30 HARI V3 ----
  if (P.fling > 0.01 && TH_WIND[pk.cur as string]) {
    const W = TH_WIND[pk.cur as string];
    const kk = clamp(propK < 0 ? 0 : propK), r = kk < 0.4 ? 0 : kk < 0.55 ? (kk - 0.4) / 0.15 : 1, e = r * r * (3 - 2 * r);
    const rel = 1 - P.fling * (1 - e);
    if (W.R) P.armR = lerpLimb(W.R, P.armR, rel);
    if (W.L) P.armL = lerpLimb(W.L, P.armL, rel);
  }
  if (P.dribble > 0.01) { const c = (t * 2.2) % 1, d = Math.sin(c * Math.PI * 2); P.armR = {a: P.armR.a - d * 6 * P.dribble, b: P.armR.b + d * 22 * P.dribble}; P.pelvisY += -Math.abs(d) * 4 * P.dribble; }
  if (P.hop > 0.01) { const kk = clamp(propK <= 0 ? 0.5 : propK); P.liftY += -Math.sin(kk * Math.PI) * 250 * P.hop; }
  if (P.paddle > 0.01) { const w = Math.sin(t * 2 * Math.PI * 0.85); P.armR = {a: P.armR.a + w * 16 * P.paddle, b: P.armR.b - w * 12 * P.paddle}; P.armL = {a: P.armL.a - w * 16 * P.paddle, b: P.armL.b + w * 12 * P.paddle}; P.lean += w * 4 * P.paddle; }
  if (P.pull > 0.01) { const w = Math.sin(t * 2 * Math.PI * 1.2); P.armR = {a: P.armR.a + w * 18 * P.pull, b: P.armR.b - w * 10 * P.pull}; P.armL = {a: P.armL.a - w * 18 * P.pull, b: P.armL.b + w * 10 * P.pull}; P.lean += w * 1.5 * P.pull; }
  if (P.kick > 0.01) { const w = Math.sin(t * 2 * Math.PI * 3); P.legR = {a: P.legR.a + w * 22 * P.kick, b: P.legR.b - Math.abs(w) * 20 * P.kick}; P.legL = {a: P.legL.a - w * 22 * P.kick, b: P.legL.b - Math.abs(w) * 20 * P.kick}; }
  if (P.crawl > 0.01) { const w = Math.sin(t * 2 * Math.PI * 2.4); P.armR = {a: P.armR.a + w * 14 * P.crawl, b: P.armR.b}; P.armL = {a: P.armL.a - w * 14 * P.crawl, b: P.armL.b}; P.legR = {a: P.legR.a - w * 12 * P.crawl, b: P.legR.b}; P.legL = {a: P.legL.a + w * 12 * P.crawl, b: P.legL.b}; }
  if (P.watch > 0.01) { const c = (t / 2.2) % 1, up = c < 0.12 ? c / 0.12 : c < 0.42 ? 1 : c < 0.55 ? 1 - (c - 0.42) / 0.13 : 0, e = up * up * (3 - 2 * up); P.armL = lerpLimb(P.armL, WATCH_L, e * P.watch); P.pitch += e * 0.3 * P.watch; }

  // ---- gerak sekunder pose KORTISOL ----
  if (P.kdrive > 0.01 && KT_START[pk.cur as string]) {
    const S0 = KT_START[pk.cur as string], e = P.kdrive * (propK <= 0 ? 1 : (() => { const c = clamp(propK); return c * c * (3 - 2 * c); })());
    P.armR = lerpLimb(S0.R, P.armR, e); P.armL = lerpLimb(S0.L, P.armL, e);
  }
  if (P.brush > 0.01) { const w = Math.sin(t * 2 * Math.PI * 4.5); P.armR = {a: P.armR.a + w * 5 * P.brush, b: P.armR.b + w * 9 * P.brush}; P.headTilt += w * 0.8 * P.brush; }
  if (P.glance > 0.01) { const c = (t / 2.4) % 1, g = c < 0.5 ? 0 : c < 0.58 ? (c - 0.5) / 0.08 : c < 0.85 ? 1 : c < 0.93 ? 1 - (c - 0.85) / 0.08 : 0, e = g * g * (3 - 2 * g);
    P.turn += e * 0.62 * P.glance; P.pitch -= e * 0.18 * P.glance; }
  if (P.punch > 0.01) { const c = (t / 0.8) % 1, k = c < 0.5 ? 0 : c < 0.6 ? (c - 0.5) / 0.1 : c < 0.72 ? 1 : 1 - (c - 0.72) / 0.28, e = k * k * (3 - 2 * k);
    P.armL = lerpLimb(PUNCH_GUARD_L, P.armL, e * P.punch + (1 - P.punch)); P.lean += e * 4 * P.punch; }
  if (P.coin > 0.01) { const c = (t / 0.9) % 1, k = c < 0.45 ? c / 0.45 : c < 0.6 ? 1 : 1 - (c - 0.6) / 0.4, e = k * k * (3 - 2 * k);
    P.armR = lerpLimb(COIN_CUP_R, P.armR, e * P.coin + (1 - P.coin)); }
  if (P.chew > 0.01) { const c = (t / 2.6) % 1, k = c < 0.22 ? c / 0.22 : c < 0.4 ? 1 : c < 0.6 ? 1 - (c - 0.4) / 0.2 : 0, e = k * k * (3 - 2 * k);
    P.armR = lerpLimb(P.armR, EAT_MOUTH_R, e * P.chew); if (c > 0.3) P.headDY += Math.abs(Math.sin(t * 2 * Math.PI * 2.8)) * 2.2 * P.chew; }
  if (P.nibble > 0.01) { const w = Math.sin(t * 2 * Math.PI * 5.5); P.armR = {a: P.armR.a + w * 2 * P.nibble, b: P.armR.b + w * 5 * P.nibble}; P.headTilt += w * 1.2 * P.nibble; }
  if (P.legBounce > 0.01) { const w = Math.abs(Math.sin(t * 2 * Math.PI * 3.4)); P.legR = {a: P.legR.a + w * 12 * P.legBounce, b: P.legR.b - w * 16 * P.legBounce}; }
  if (P.swish > 0.01) { const w = Math.sin(t * 2 * Math.PI * 2.2); P.armR = {a: P.armR.a, b: P.armR.b + w * 8 * P.swish}; P.armL = {a: P.armL.a, b: P.armL.b + w * 8 * P.swish}; }

  // ---- gerak sekunder pose CALON SUAMI ----
  if (P.bowBob > 0.01) { const c = (t / 2.2) % 1, k = c < 0.3 ? Math.sin((c / 0.3) * Math.PI) : 0; P.lean += k * 5 * P.bowBob; P.pitch += k * 0.12 * P.bowBob; }
  if (P.vib > 0.01) { const c = (t / 1.4) % 1, tw = c < 0.25 ? Math.sin((c / 0.25) * Math.PI) : 0; P.armR = {a: P.armR.a + Math.sin(t * 60) * 1.5 * P.vib - tw * 8 * P.vib, b: P.armR.b + tw * 14 * P.vib}; }
  if (P.peekDown > 0.01) { const c = (t / 2.6) % 1, g2 = c < 0.55 ? 0 : c < 0.65 ? (c - 0.55) / 0.1 : c < 0.85 ? 1 : c < 0.95 ? 1 - (c - 0.85) / 0.1 : 0;
    P.pitch += g2 * 0.32 * P.peekDown; P.turn -= g2 * 0.25 * P.peekDown; }
  if (P.thumbFlick > 0.01) { const c = (t / 0.5) % 1; P.armL = {a: P.armL.a, b: P.armL.b - P.thumbFlick * (c < 0.2 ? Math.sin((c / 0.2) * Math.PI) * 7 : 0)}; }
  if (P.huff > 0.01) { const c = (t / 1.8) % 1, k = c < 0.2 ? Math.sin((c / 0.2) * Math.PI) : 0; P.shoulder += k * 0.6 * P.huff; P.liftY -= k * 6 * P.huff; P.roll += Math.sin(t * 2 * Math.PI * 0.3) * 2 * P.huff; }
  if (P.flail > 0.01) { const w = t * 2 * Math.PI * 2.3, kA = Math.max(0, Math.sin(w)), kB = Math.max(0, Math.sin(w + Math.PI));
    P.legL = {a: P.legL.a + kA * 70 * P.flail, b: P.legL.b - kA * 30 * P.flail}; P.legR = {a: P.legR.a - kB * 70 * P.flail, b: P.legR.b - kB * 30 * P.flail};
    P.armR = {a: P.armR.a + Math.sin(w * 1.1) * 14 * P.flail, b: P.armR.b - Math.abs(Math.sin(w * 1.1)) * 30 * P.flail};
    P.armL = {a: P.armL.a + Math.sin(w * 1.1 + 2) * 14 * P.flail, b: P.armL.b - Math.abs(Math.sin(w * 1.1 + 2)) * 30 * P.flail}; P.headTilt += Math.sin(w * 0.5) * 6 * P.flail; }
  if (P.sneak > 0.01) { const w = t * 2 * Math.PI * 0.75, kA = Math.max(0, Math.sin(w)), kB = Math.max(0, -Math.sin(w));
    P.legL = {a: P.legL.a + kA * 40 * P.sneak, b: P.legL.b - kA * 70 * P.sneak}; P.legR = {a: P.legR.a + kB * 34 * P.sneak, b: P.legR.b - kB * 66 * P.sneak};
    P.pelvisY += (kA + kB) * 6 * P.sneak; const c = (t / 3.2) % 1, lb = c > 0.6 && c < 0.85 ? Math.sin(((c - 0.6) / 0.25) * Math.PI) : 0; P.turn -= lb * 0.9 * P.sneak; P.lean -= lb * 4 * P.sneak; }
  if (P.recoil > 0.01) { const c = (t / 2.0) % 1, k = c < 0.08 ? c / 0.08 : c < 0.5 ? 1 : c < 0.8 ? 1 - (c - 0.5) / 0.3 : 0; P.lean -= k * 6 * P.recoil; P.headDY -= k * 6 * P.recoil;
    P.armL = {a: P.armL.a + Math.sin(t * 40) * 2 * P.recoil, b: P.armL.b}; }
  if (P.wavePalms > 0.01) { const w = Math.sin(t * 2 * Math.PI * 1.6); P.armR = {a: P.armR.a + w * 10 * P.wavePalms, b: P.armR.b - w * 8 * P.wavePalms};
    P.armL = {a: P.armL.a - w * 10 * P.wavePalms, b: P.armL.b + w * 8 * P.wavePalms}; P.turn += w * 0.12 * P.wavePalms; }
  if (P.pound > 0.01) { const kk = clamp(propK <= 0 ? ((t / 1.6) % 1) : propK), up = kk < 0.42 ? Math.sin((kk / 0.42) * Math.PI / 2) : kk < 0.5 ? 1 - (kk - 0.42) / 0.08 : 0;
    P.armR = lerpLimb(P.armR, POUND_UP_R, up * P.pound); P.lean -= up * 3 * P.pound; if (kk >= 0.5 && kk < 0.58) { P.lean += 3 * P.pound; P.shoulder += 0.3 * P.pound; } }
  if (P.glare > 0.01) { const k = Math.sin(t * 2 * Math.PI * 0.18) * 0.5 + 0.5; P.lean += k * 4 * P.glare; P.headDY += k * 3 * P.glare; }
  if (P.absentNod > 0.01) { const nd = Math.max(0, Math.sin(t * 2 * Math.PI * 0.9 + Math.sin(t * 1.3) * 1.2)); P.pitch += nd * 0.16 * P.absentNod; P.headTilt += Math.sin(t * 0.7) * 3 * P.absentNod; }
  if (P.groove > 0.01) { const w = Math.sin(t * 2 * Math.PI * 1.1); P.headTilt += w * 7 * P.groove; P.legL = {a: P.legL.a, b: P.legL.b + Math.max(0, w) * 12 * P.groove}; }
  if (P.typeLow > 0.01) { const w = t * 2 * Math.PI * 7; P.armR = {a: P.armR.a, b: P.armR.b + Math.sin(w) * 5 * P.typeLow}; P.armL = {a: P.armL.a, b: P.armL.b + Math.sin(w + 2) * 5 * P.typeLow};
    const c = (t / 2.8) % 1, up2 = c > 0.7 && c < 0.85 ? Math.sin(((c - 0.7) / 0.15) * Math.PI) : 0; P.pitch -= up2 * 0.4 * P.typeLow; }
  if (P.shiver > 0.01) { const wA = Math.abs(Math.sin(t * 2 * Math.PI * 4.2)), wB = Math.abs(Math.sin(t * 2 * Math.PI * 4.2 + 1.3));
    P.legR = {a: P.legR.a + wA * 10 * P.shiver, b: P.legR.b - wA * 14 * P.shiver}; P.legL = {a: P.legL.a + wB * 10 * P.shiver, b: P.legL.b - wB * 14 * P.shiver};
    P.lean += Math.sin(t * 47) * 1.6 * P.shiver; P.armR = {a: P.armR.a + Math.sin(t * 41) * 2.5 * P.shiver, b: P.armR.b}; P.armL = {a: P.armL.a + Math.sin(t * 43) * 2.5 * P.shiver, b: P.armL.b}; }
  if (P.sway > 0.01) { P.lean += Math.sin(t * 2 * Math.PI * 0.2) * 3 * P.sway; P.headTilt += Math.sin(t * 2 * Math.PI * 0.2 + 0.8) * 3 * P.sway; }
  if (P.laugh > 0.01) { const w = Math.abs(Math.sin(t * 2 * Math.PI * 3)); P.shoulder += w * 0.35 * P.laugh; P.lean -= w * 2 * P.laugh; P.headTilt += Math.sin(t * 2 * Math.PI * 0.5) * 4 * P.laugh; P.pitch -= w * 0.06 * P.laugh; }
  if (P.demand > 0.01) { const c = (t / 0.7) % 1, k = c < 0.25 ? Math.sin((c / 0.25) * Math.PI) : 0; P.armR = {a: P.armR.a + k * 6 * P.demand, b: P.armR.b + k * 12 * P.demand}; P.lean += k * 2 * P.demand; }
  if (P.oath > 0.01) { const w = Math.sin(t * 2 * Math.PI * 0.6); P.armR = {a: P.armR.a + w * 3 * P.oath, b: P.armR.b}; P.headTilt += w * 2 * P.oath; }

  // ---- gerak sekunder pose SERIBU ADEGAN ----
  const ss = (x: number) => { const c = clamp(x); return c * c * (3 - 2 * c); };
  let paceDX = 0;
  if (P.follow > 0.01) { // propK > 0: sapuan terkendali scene (0 = kiri, 1 = kanan); selain itu siklus 4 dtk
    const k = propK > 0 ? ss(propK) : (() => { const c = (t / 4) % 1; return c < 0.7 ? ss(c / 0.7) : 1 - ss((c - 0.7) / 0.3); })();
    P.turn += (-0.55 + k * 1.1) * P.follow; P.headTilt += (k - 0.5) * 6 * P.follow; P.pitch -= Math.sin(k * Math.PI) * 0.06 * P.follow; P.lean += (k - 0.5) * 3 * P.follow; }
  if (P.templeTap > 0.01) { const c = (t / 0.42) % 1, k = c < 0.35 ? Math.sin((c / 0.35) * Math.PI) : 0; P.armL = {a: P.armL.a - k * 3 * P.templeTap, b: P.armL.b - k * 10 * P.templeTap}; P.headTilt += k * 1.5 * P.templeTap; }
  if (P.reachAir > 0.01) { const c = (t / 3.2) % 1, k = c < 0.55 ? ss(c / 0.55) : c < 0.75 ? 1 : 1 - ss((c - 0.75) / 0.25);
    P.armL = lerpLimb(lerpLimb(REACH_IN_L, REACH_OUT_L, 0.45 + 0.55 * k), P.armL, 1 - P.reachAir); P.lean += k * 3 * P.reachAir; }
  if (P.lonely > 0.01) { const c = (t / 5.5) % 1, g2 = c < 0.6 ? 0 : c < 0.68 ? (c - 0.6) / 0.08 : c < 0.88 ? 1 : c < 0.96 ? 1 - (c - 0.88) / 0.08 : 0;
    P.turn -= ss(g2) * 0.55 * P.lonely; P.pitch -= ss(g2) * 0.16 * P.lonely; P.lean += Math.sin(t * 2 * Math.PI * 0.12) * 2.4 * P.lonely; }
  if (P.hoodTap > 0.01) { const k = Math.max(0, Math.sin(t * 2 * Math.PI * 1.1)); P.legL = {a: P.legL.a, b: P.legL.b - k * 10 * P.hoodTap}; P.shoulder += Math.sin(t * 2 * Math.PI * 0.25) * 0.08 * P.hoodTap; }
  if (P.gazeUp > 0.01) { P.headTilt += Math.sin(t * 2 * Math.PI * 0.18) * 4 * P.gazeUp; P.pitch += Math.sin(t * 2 * Math.PI * 0.27) * 0.05 * P.gazeUp; P.lean += Math.sin(t * 2 * Math.PI * 0.15) * 1.6 * P.gazeUp; }
  if (P.countBob > 0.01) { const c = (t / 0.55) % 1, k = c < 0.3 ? Math.sin((c / 0.3) * Math.PI) : 0; P.armL = {a: P.armL.a + k * 3 * P.countBob, b: P.armL.b - k * 6 * P.countBob}; P.armR = {a: P.armR.a, b: P.armR.b + k * 7 * P.countBob}; }
  if (P.compare > 0.01) { const c = (t / 2.4) % 1, k = c < 0.4 ? 0 : c < 0.5 ? ss((c - 0.4) / 0.1) : c < 0.9 ? 1 : 1 - ss((c - 0.9) / 0.1);
    P.turn += (-0.42 + k * 0.84) * P.compare; P.headTilt += (k - 0.5) * 8 * P.compare; P.armR = {a: P.armR.a + (1 - k) * 4, b: P.armR.b}; P.armL = {a: P.armL.a + k * 4, b: P.armL.b}; }
  if (P.dismiss > 0.01) { const c = (t / 0.62) % 1, k = c < 0.22 ? ss(c / 0.22) : 1 - ss((c - 0.22) / 0.78);
    P.armR = {a: P.armR.a + k * 22 * P.dismiss, b: P.armR.b + k * 26 * P.dismiss}; P.armL = {a: P.armL.a + k * 22 * P.dismiss, b: P.armL.b + k * 26 * P.dismiss}; P.lean -= k * 2 * P.dismiss; }
  if (P.angryType > 0.01) { const w = t * 2 * Math.PI * 8; P.armR = {a: P.armR.a, b: P.armR.b + Math.sin(w) * 6 * P.angryType}; P.armL = {a: P.armL.a, b: P.armL.b + Math.sin(w + 2.4) * 6 * P.angryType};
    const c = (t / 1.3) % 1, jab = c < 0.1 ? Math.sin((c / 0.1) * Math.PI) : 0; P.lean += jab * 4 * P.angryType; P.headDY += jab * 4 * P.angryType; }
  if (P.shrugPulse > 0.01) { const c = (t / 2.1) % 1, k = c < 0.25 ? ss(c / 0.25) : c < 0.55 ? 1 : 1 - ss((c - 0.55) / 0.3);
    P.shoulder += k * 0.9 * P.shrugPulse; P.armR = {a: P.armR.a + k * 10 * P.shrugPulse, b: P.armR.b - k * 8 * P.shrugPulse}; P.armL = {a: P.armL.a + k * 10 * P.shrugPulse, b: P.armL.b - k * 8 * P.shrugPulse}; P.headTilt += k * 4 * P.shrugPulse; }
  if (P.yellPulse > 0.01) { const c = (t / 1.15) % 1, k = c < 0.12 ? ss(c / 0.12) : c < 0.6 ? 1 : 1 - ss((c - 0.6) / 0.4);
    P.lean += k * 5 * P.yellPulse; P.headDY -= k * 4 * P.yellPulse; P.pitch -= k * 0.1 * P.yellPulse; P.armR = {a: P.armR.a + Math.sin(t * 31) * 1.4 * P.yellPulse, b: P.armR.b}; }
  if (P.kickK > 0.01) { const kk = clamp(propK <= 0 ? ((t / 1.8) % 1) : propK), e = kk < 0.45 ? ss(kk / 0.45) : kk < 0.6 ? 1 - ss((kk - 0.45) / 0.15) : 0;
    const hit = kk < 0.45 ? 0 : kk < 0.6 ? ss((kk - 0.45) / 0.15) : 1 - ss((kk - 0.6) / 0.4) * 0.85;
    P.legL = lerpLimb(lerpLimb({a: 4, b: -3}, KICK_WIND, e), KICK_HIT, hit * P.kickK); P.lean += (e * -4 + hit * 5) * P.kickK; P.pelvisY -= hit * 10 * P.kickK; }
  if (P.pace > 0.01) { const w = t * 2 * Math.PI * 0.16, dir2 = Math.cos(w); paceDX = Math.sin(w) * 130 * P.pace;
    P.turn += Math.max(-1, Math.min(1, dir2 * 4)) * 0.6 * P.pace; P.walk *= Math.min(1, Math.abs(dir2) * 3); }
  if (P.frozen > 0.01) { const c = (t / 4.4) % 1, tw = c > 0.82 && c < 0.88 ? Math.sin(((c - 0.82) / 0.06) * Math.PI) : 0; P.armR = {a: P.armR.a, b: P.armR.b - tw * 6 * P.frozen}; breathK = 1 - 0.4 * P.frozen; }
  if (P.hesitate > 0.01) { const c = (t / 3.4) % 1, k = c < 0.45 ? ss(c / 0.45) : c < 0.6 ? 1 : 1 - ss((c - 0.6) / 0.35);
    P.armL = lerpLimb(lerpLimb(HES_IN_L, HES_OUT_L, k), P.armL, 1 - P.hesitate); P.lean += (k - 0.4) * 6 * P.hesitate; P.pitch += (1 - k) * 0.08 * P.hesitate; }
  if (P.paperShake > 0.01) { P.armR = {a: P.armR.a + Math.sin(t * 37) * 0.9 * P.paperShake, b: P.armR.b + Math.sin(t * 29) * 1.2 * P.paperShake}; P.armL = {a: P.armL.a + Math.sin(t * 33) * 0.9 * P.paperShake, b: P.armL.b}; }

  // ---- gerak sekunder pose DIGUYUR DOPAMIN ----
  let glanceK = 1, swingA = 0;
  if (P.sip > 0.01) { const c = (t / 3.6) % 1, k = c < 0.22 ? ss(c / 0.22) : c < 0.5 ? 1 : c < 0.72 ? 1 - ss((c - 0.5) / 0.22) : 0;
    P.armR = lerpLimb(P.armR, SIP_UP_R, k * P.sip); P.pitch -= k * (c > 0.25 && c < 0.5 ? 0.14 : 0.06) * P.sip; P.headTilt -= k * 3 * P.sip; lidAdd += k * 0.25 * P.sip; }
  if (P.sneakPeek > 0.01) { const c = (t / 3.0) % 1, g2 = c < 0.62 ? 0 : c < 0.68 ? (c - 0.62) / 0.06 : c < 0.9 ? 1 : c < 0.96 ? 1 - (c - 0.9) / 0.06 : 0;
    const side = Math.floor(t / 3.0) % 2 ? 1 : -1; P.pitch -= ss(g2) * 0.42 * P.sneakPeek; P.headDY -= ss(g2) * 8 * P.sneakPeek; P.turn += ss(g2) * side * 0.35 * P.sneakPeek;
    P.armR = {a: P.armR.a, b: P.armR.b + (Math.sin(t * 2 * Math.PI * 1.8) > 0.6 ? -4 : 0) * P.sneakPeek}; }
  if (P.handRub > 0.01) { const w = Math.sin(t * 2 * Math.PI * 3.1); P.armR = {a: P.armR.a + w * 3 * P.handRub, b: P.armR.b - w * 7 * P.handRub};
    P.armL = {a: P.armL.a - w * 3 * P.handRub, b: P.armL.b + w * 7 * P.handRub}; P.pelvisY += Math.abs(Math.sin(t * 2 * Math.PI * 1.1)) * 4 * P.handRub;
    P.headTilt += Math.sin(t * 2 * Math.PI * 0.6) * 3 * P.handRub; }
  if (P.slowNod > 0.01) { const nd = Math.max(0, Math.sin(t * 2 * Math.PI * 0.55)); P.pitch += nd * 0.15 * P.slowNod; P.headDY += nd * 3 * P.slowNod;
    P.armL = {a: P.armL.a + Math.sin(t * 2 * Math.PI * 1.4) * 2.5 * P.slowNod, b: P.armL.b + Math.sin(t * 2 * Math.PI * 1.4 + 1) * 4 * P.slowNod}; }
  if (P.bliss > 0.01) { const w = t * 2 * Math.PI * 0.3; P.lean += Math.sin(w) * 3.5 * P.bliss; P.headTilt += Math.sin(w + 0.9) * 7 * P.bliss;
    P.pitch += Math.sin(w * 2) * 0.05 * P.bliss; P.pelvisY += Math.sin(w * 2) * 3 * P.bliss; lidAdd += 0.15 * P.bliss;
    P.armR = {a: P.armR.a + Math.sin(w + 2) * 5 * P.bliss, b: P.armR.b}; P.armL = {a: P.armL.a + Math.sin(w + 2.6) * 5 * P.bliss, b: P.armL.b}; }
  if (P.askPump > 0.01) { const c = (t / 1.3) % 1, k = c < 0.2 ? Math.sin((c / 0.2) * Math.PI) : 0;
    P.armR = {a: P.armR.a + k * 6 * P.askPump, b: P.armR.b - k * 8 * P.askPump}; P.armL = {a: P.armL.a + k * 6 * P.askPump, b: P.armL.b - k * 8 * P.askPump};
    P.shoulder += k * 0.25 * P.askPump; P.headTilt += Math.sin(t * 2 * Math.PI * 0.4) * 3 * P.askPump;
    if (propK >= 0.5) P.armR = lerpLimb(P.armR, ASK_HANG_R, P.askPump); }
  if (P.slump > 0.01) { breathK = 1 + 2.5 * P.slump; const w = t * 2 * Math.PI * 0.12; P.headTilt += Math.sin(w) * 4 * P.slump; P.pitch += (Math.sin(w * 1.7) * 0.5 + 0.5) * 0.08 * P.slump;
    P.armR = {a: P.armR.a + Math.sin(t * 0.8) * 1.5 * P.slump, b: P.armR.b}; }
  if (P.chinNod > 0.01) { const c = (t / 2.4) % 1, k = c < 0.18 ? Math.sin((c / 0.18) * Math.PI) : 0; P.pitch += k * 0.08 * P.chinNod; P.headDY += k * 4 * P.chinNod;
    P.armL = {a: P.armL.a + k * 2 * P.chinNod, b: P.armL.b - k * 3 * P.chinNod}; P.lean += Math.sin(t * 2 * Math.PI * 0.2) * 1.2 * P.chinNod; }
  if (P.stretchYawn > 0.01) { const c = (t / 4.0) % 1, k = c < 0.35 ? ss(c / 0.35) : c < 0.7 ? 1 : 1 - ss((c - 0.7) / 0.3);
    P.lean += Math.sin(t * 2 * Math.PI * 0.25) * 4 * k * P.stretchYawn; P.torsoSY *= 1 + 0.03 * k * P.stretchYawn; P.pelvisY += k * 6 * P.stretchYawn;
    P.armR = {a: P.armR.a - (1 - k) * 18 * P.stretchYawn, b: P.armR.b - (1 - k) * 40 * P.stretchYawn}; P.armL = {a: P.armL.a - (1 - k) * 18 * P.stretchYawn, b: P.armL.b - (1 - k) * 40 * P.stretchYawn};
    P.yawn = P.yawn * (0.35 + 0.65 * k); }
  if (P.heavyHead > 0.01) { const w = t * 2 * Math.PI * 0.22; P.headTilt += Math.sin(w) * 6 * P.heavyHead; P.headDY += (Math.sin(w * 2) * 0.5 + 0.5) * 5 * P.heavyHead;
    P.lean += Math.sin(w) * 2.5 * P.heavyHead; P.armR = {a: P.armR.a - Math.sin(w) * 3 * P.heavyHead, b: P.armR.b}; P.armL = {a: P.armL.a + Math.sin(w) * 3 * P.heavyHead, b: P.armL.b}; }
  if (P.shrugAsk > 0.01) { const c = (t / 1.7) % 1, k = c < 0.18 ? ss(c / 0.18) : c < 0.5 ? 1 : 1 - ss((c - 0.5) / 0.3); P.shoulder += k * 0.35 * P.shrugAsk;
    P.armR = {a: P.armR.a + k * 5 * P.shrugAsk, b: P.armR.b + k * 6 * P.shrugAsk}; P.armL = {a: P.armL.a + k * 5 * P.shrugAsk, b: P.armL.b + k * 6 * P.shrugAsk}; P.lean += k * 2 * P.shrugAsk; }
  if (P.mapTurn > 0.01) { const w = Math.sin(t * 2 * Math.PI * 0.35); P.armR = {a: P.armR.a + w * 5 * P.mapTurn, b: P.armR.b - w * 4 * P.mapTurn};
    P.armL = {a: P.armL.a - w * 5 * P.mapTurn, b: P.armL.b + w * 4 * P.mapTurn}; P.headTilt += w * 7 * P.mapTurn; }
  if (P.okNod > 0.01) { const c = (t / 1.9) % 1, nd = c < 0.36 ? Math.abs(Math.sin((c / 0.36) * Math.PI * 2)) : 0; P.pitch += nd * 0.16 * P.okNod; P.headDY += nd * 3 * P.okNod;
    P.armR = {a: P.armR.a + nd * 3 * P.okNod, b: P.armR.b}; }
  if (P.trudge > 0.01) { // propK < 0,4: menatap rintangan (kanan layar, depan); >= 0,4 (default): balik badan (punggung) jalan malas + kibas tangan
    const kk = propK > 0 ? clamp(propK) : 1, bk = ss((kk - 0.36) / 0.08);
    const c = (t / 2.6) % 1, fl = c < 0.25 ? Math.sin((c / 0.25) * Math.PI) : 0;
    P.turn = lerp(0.5, P.turn, bk); P.walk *= bk; P.back = bk > 0.5 ? P.trudge : 0;
    P.armL = lerpLimb({a: 9, b: -6}, {a: P.armL.a - fl * 10 * P.trudge, b: P.armL.b + fl * 22 * P.trudge}, bk);
    P.headTilt += Math.sin(t * 2 * Math.PI * 0.8) * 2 * P.trudge; P.shoulder += (1 - bk) * 0.2 * P.trudge; }
  if (P.slowScratch > 0.01) { const w = Math.sin(t * 2 * Math.PI * 1.15); P.armR = {a: P.armR.a + w * 2.5 * P.slowScratch, b: P.armR.b + w * 6 * P.slowScratch};
    P.headTilt += w * 1.5 * P.slowScratch; lidAdd += (Math.sin(t * 2 * Math.PI * 0.3) * 0.5 + 0.5) * 0.18 * P.slowScratch; }
  if (P.twiceNod > 0.01) { const c = (t / 2.0) % 1, nd = c < 0.42 ? Math.abs(Math.sin((c / 0.42) * Math.PI * 2)) : 0; P.pitch += nd * 0.17 * P.twiceNod; P.headDY += nd * 4 * P.twiceNod; }
  if (P.swipeAir > 0.01) { const c = (t / 1.4) % 1, k = c < 0.35 ? ss(c / 0.35) : c < 0.55 ? 1 : 1 - ss((c - 0.55) / 0.45);
    P.armR = {a: P.armR.a - k * 18 * P.swipeAir, b: P.armR.b + k * 26 * P.swipeAir}; P.turn += (k - 0.5) * 0.2 * P.swipeAir; }
  if (P.farGaze > 0.01) { glanceK = 1 - P.farGaze; const w = t * 2 * Math.PI * 0.09; P.lean += Math.sin(w) * 1.6 * P.farGaze; P.headTilt += Math.sin(w + 1) * 2 * P.farGaze; breathK = 1 - 0.3 * P.farGaze; }
  if (P.swingSeat > 0.01) { const w = t * 2 * Math.PI * 0.3; swingA = Math.sin(w) * 6 * P.swingSeat;
    P.legR = {a: P.legR.a - Math.sin(w - 0.6) * 9 * P.swingSeat, b: P.legR.b - Math.max(0, Math.sin(w - 0.6)) * 12 * P.swingSeat};
    P.legL = {a: P.legL.a - Math.sin(w - 0.6) * 9 * P.swingSeat, b: P.legL.b - Math.max(0, Math.sin(w - 0.6)) * 12 * P.swingSeat}; }

  // ---- gerak khas pose SEJAK REMAJA (crossfade antar pose supaya tidak patah) ----
  const RX = rjX0();
  {
    const w1 = pk.first ? 1 : ss((frame - pk.at) / 9);
    if (w1 < 1 && RJ_SET.has(pk.prev as string)) rjMove(pk.prev as string, P, RX, t, propKPrev ?? propK, 1 - w1, ikArm);
    if (RJ_SET.has(pk.cur as string)) rjMove(pk.cur as string, P, RX, t, propK, w1, ikArm);
    lidAdd += RX.lid; glanceK *= RX.glance; if (RX.breath !== 1) breathK = RX.breath; P.yawn = Math.max(P.yawn, RX.yawn);
  }

  // walking / running cycle
  const cyc = t * 2 * Math.PI * (1.6 + P.run * 1.6) * walkSpeed;
  const sw = Math.sin(cyc);
  const wAmp = P.walk * 26 + P.run * 48;
  const legR = {a: P.legR.a + sw * wAmp, b: P.legR.b - Math.max(0, -sw) * (P.walk * 30 + P.run * 70)};
  const legL = {a: P.legL.a + sw * wAmp, b: P.legL.b - Math.max(0, sw) * (P.walk * 30 + P.run * 70)};
  const armSw = (P.walk * 22 + P.run * 40) * (1 - P.pocketWalk);
  const armR = {a: P.armR.a - sw * armSw, b: P.armR.b - P.run * 70};
  const armL = P.holdUpL > 0.5 ? {a: P.armL.a + sw * 3, b: P.armL.b} : {a: P.armL.a - sw * armSw, b: P.armL.b - P.run * 70};
  const stepBob = -(Math.abs(Math.cos(cyc)) * (P.walk * 6 + P.run * 14));

  // head shake
  const shakeTurn = P.shake * Math.sin(t * 2 * Math.PI * 2.4) * 0.9;
  const turn = clamp(P.turn + shakeTurn + (lookAt.x + RX.lookX) * 0.15, -1, 1);

  // blink
  let blink = 0;
  {
    const period = 2 + rand(blinkSeed) * 2; // 2-4 s
    const k = Math.floor(t / period);
    const tb = t - k * period - rand(blinkSeed + k * 7.1) * 0.6;
    if (tb >= 0 && tb < 0.17) blink = Math.sin((tb / 0.17) * Math.PI);
  }

  // lirikan: tiap ±1,8 dtk mata melirik sebentar ke samping lalu kembali
  let glance = 0;
  {
    const gp = 1.8 + rand(blinkSeed * 3.3) * 0.6;
    const gk = Math.floor(t / gp);
    const gt = t - gk * gp;
    if (rand(gk * 4.1 + blinkSeed) > 0.45 && gt > 0.3 && gt < 1.0) glance = (rand(gk * 7.7 + blinkSeed) > 0.5 ? 1 : -1) * 0.45;
  }

  // ----- geometry -----
  const pelvis = {x: wsh * 5, y: -P.pelvisY + stepBob};
  const thighL = 108 * P.thighS;
  const shinL = 100 * P.shinS;
  const legPts = (side: -1 | 1, l: Limb) => {
    const hip = {x: pelvis.x + side * 30, y: pelvis.y + 6};
    const a1 = side * l.a;
    const d1 = dir(a1);
    const knee = {x: hip.x + d1[0] * thighL, y: hip.y + d1[1] * thighL};
    const a2 = a1 + side * l.b;
    const d2 = dir(a2);
    const foot = {x: knee.x + d2[0] * shinL, y: knee.y + d2[1] * shinL};
    return {hip, knee, foot, a2};
  };
  const LR = legPts(-1, legR);
  const LL = legPts(1, legL);

  const torsoH = 178 * P.torsoSY * (1 + breathe * 0.008 * breathK);
  const neck = {x: 0, y: -torsoH};
  const armPts = (side: -1 | 1, l: Limb) => {
    const sh = {x: side * 66, y: -torsoH + 22 - P.shoulder * 12};
    const a1 = side * l.a;
    const d1 = dir(a1);
    const el = {x: sh.x + d1[0] * 84, y: sh.y + d1[1] * 84};
    const a2 = a1 + side * l.b;
    const d2 = dir(a2);
    const hand = {x: el.x + d2[0] * 78, y: el.y + d2[1] * 78};
    return {sh, el, hand, a2};
  };
  const AR = armPts(-1, armR);
  const AL = armPts(1, armL);

  const fid = `${id}`;
  const shoe = (f: {x: number; y: number}, a2: number, side: number) => outfit === 'bare30' ? (
    <g transform={`translate(${f.x},${f.y}) rotate(${-a2 * 0.25 + side * 6})`}>{/* kaki telanjang + jari */}
      <path d={`M ${-20 + side * 4} -16 L ${18 + side * 4} -16 L ${26 + side * 8} 8 Q ${28 + side * 8} 20 ${12 + side * 8} 20 L ${-20 + side * 4} 20 Q ${-26 + side * 4} 20 ${-26 + side * 4} 6 Z`} fill={C.skin} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={side * (4 + i * 6) + side * 8} cy={18} r={3.4} fill={C.skinShade} />)}
    </g>
  ) : outfit === 'homewear' || outfit === 'tee' || outfit === 'tee30' || outfit === 'henley' ? (
    <g transform={`translate(${f.x},${f.y}) rotate(${-a2 * 0.25 + side * 6})`}>{/* kaus kaki rumah abu + garis rib */}
      <path d={`M ${-24 + side * 4} -14 L ${22 + side * 4} -14 L ${28 + side * 8} 10 Q ${28 + side * 8} 22 ${12 + side * 8} 22 L ${-24 + side * 4} 22 Q ${-30 + side * 4} 22 ${-30 + side * 4} 10 Z`} fill={O.shoe} />
      <rect x={-24 + side * 4} y={-16} width={46} height={9} rx={4} fill={outfit === 'tee' || outfit === 'tee30' ? '#454953' : '#C3C8D4'} />
      <path d={`M ${-22 + side * 4} 14 L ${20 + side * 8} 14`} stroke={O.sole} strokeWidth={4} strokeLinecap="round" />
    </g>
  ) : (
    <g transform={`translate(${f.x},${f.y}) rotate(${-a2 * 0.25 + side * 6})`}>
      <rect x={-30 + side * 6} y={-8} width={60} height={30} rx={14} fill={O.shoe} />
      <rect x={-31 + side * 6} y={12} width={62} height={11} rx={5} fill={O.sole} />
      <rect x={-20 + side * 6} y={-4} width={26} height={6} rx={3} fill={C.navyLight} opacity={0.7} />
    </g>
  );

  const limbPath = (a: {x: number; y: number}, b: {x: number; y: number}, c: {x: number; y: number}) =>
    `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y}`;

  const hand = (pts: {el: {x: number; y: number}; hand: {x: number; y: number}; a2: number}, side: -1 | 1, point = 0, bracelet = false) => {
    const d = dir(pts.a2);
    const cuff = {x: pts.hand.x - d[0] * 20, y: pts.hand.y - d[1] * 20};
    return (
      <g>
        <line x1={cuff.x - d[0] * 6} y1={cuff.y - d[1] * 6} x2={cuff.x + d[0] * 4} y2={cuff.y + d[1] * 4}
          stroke={O.cuff} strokeWidth={36} strokeLinecap="round" />
        {bracelet && [0, 1, 2, 3, 4, 5, 6].map((i) => {
          const px = -d[1];
          const py = d[0];
          const s = (i - 3) * 5.2;
          return (
            <circle key={i} cx={cuff.x + d[0] * 12 + px * s} cy={cuff.y + d[1] * 12 + py * s} r={4.4}
              fill={i % 2 ? C.wood : C.woodLight} />
          );
        })}
        {P.gloves > 0.5 ? (
          <g transform={`translate(${pts.hand.x},${pts.hand.y}) rotate(${-pts.a2})`}>
            <rect x={-25} y={-26} width={50} height={24} rx={8} fill="#C9A23A" />
            <path d="M -24 -6 Q -30 30 -10 38 Q 14 44 24 28 Q 30 6 24 -6 Z" fill="#E2B94A" />
            <ellipse cx={-side * 24} cy={4} rx={10} ry={16} fill="#E2B94A" transform={`rotate(${side * 30})`} />
            <path d="M -14 10 Q 0 18 14 10 M -10 22 Q 0 28 10 22" stroke="#B8912E" strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d="M -16 -2 Q -18 16 -12 26" stroke="#FFF2C2" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
          </g>
        ) : (
        <g transform={`translate(${pts.hand.x},${pts.hand.y}) rotate(${-pts.a2})`}>
          {(side === 1 ? P.palmL : P.palmR) > 0.5 ? (
            <g transform="scale(1.22)">{/* klip: telapak terbuka, jari mekar searah lengan bawah */}
              {[-1.5, -0.5, 0.5, 1.5].map((k) => (
                <rect key={k} x={-4.5 + k * 9.5} y={8} width={9} height={k === -0.5 || k === 0.5 ? 30 : 26} rx={4.5} fill={C.skin}
                  transform={`rotate(${k * 7},${k * 9.5},10)`} />
              ))}
              <ellipse cx={0} cy={4} rx={19} ry={18} fill={C.skin} />
              <rect x={-side * 24 - 4.5} y={-8} width={9} height={24} rx={4.5} fill={C.skin} transform={`rotate(${side * 42},${-side * 16},0)`} />
              <path d="M -9 2 Q 0 8 9 2" stroke={C.skinShade} strokeWidth={2.2} fill="none" strokeLinecap="round" />
            </g>
          ) : side === 1 && P.thumbL > 0.5 ? (
            <g>{/* klip: kepalan + jempol menunjuk ke BAWAH layar (dunia) */}
              <g transform={`rotate(${pts.a2})`}>
                <rect x={-7} y={6} width={14} height={40} rx={7} fill={C.skin} stroke={C.skinShade} strokeWidth={2} />
                <rect x={-21} y={-20} width={42} height={36} rx={14} fill={C.skin} />
                {[-1, 0, 1].map((k) => <path key={k} d={`M -17 ${k * 9 - 3} L 12 ${k * 9 - 3}`} stroke={C.skinShade} strokeWidth={2.2} strokeLinecap="round" />)}
              </g>
            </g>
          ) : side === 1 && P.fingerUpL > 0.5 ? (
            <g transform={`rotate(${pts.a2})`}>{/* klip: kepalan + telunjuk TEGAK ke atas (dunia), mis. "ssst" di depan bibir */}
              <rect x={-6} y={-52} width={12} height={44} rx={6} fill={C.skin} stroke={C.skinShade} strokeWidth={1.5} />
              <rect x={-19} y={-14} width={38} height={34} rx={13} fill={C.skin} />
              {[0, 1].map((k) => <path key={k} d={`M -15 ${k * 9 - 2} L 12 ${k * 9 - 2}`} stroke={C.skinShade} strokeWidth={2.2} strokeLinecap="round" />)}
            </g>
          ) : (<>
          <ellipse cx={0} cy={2} rx={17} ry={19} fill={C.skin} />
          <ellipse cx={-side * 14} cy={-4} rx={7} ry={10} fill={C.skin} transform={`rotate(${side * 30})`} />
          {point > 0.5 ? (
            <rect x={-5} y={10} width={11} height={34} rx={5.5} fill={C.skin} />
          ) : (
            <path d="M -12 12 Q 0 22 12 12" stroke={C.skinShade} strokeWidth={2.5} fill="none" strokeLinecap="round" />
          )}
          </>)}
        </g>
        )}
      </g>
    );
  };

  const arm = (pts: ReturnType<typeof armPts>, side: -1 | 1, point = 0, bracelet = false) => outfit === 'rollshirt' ? (
    <g>{/* kemeja lengan digulung: lengan atas + 25 % lengan bawah kain navy, gulungan tebal 2 lipatan, lengan bawah kulit */}
      <path d={limbPath(pts.sh, pts.el, pts.hand)} stroke={C.skin} strokeWidth={31} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={limbPath(pts.sh, pts.el, pts.hand)} stroke={C.skinShade} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.4}
        transform={`translate(${side * 8},2)`} />
      {(() => {
        const m = {x: pts.el.x + (pts.hand.x - pts.el.x) * 0.26, y: pts.el.y + (pts.hand.y - pts.el.y) * 0.26};
        const dx = pts.hand.x - pts.el.x, dy = pts.hand.y - pts.el.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
        const r0 = {x: m.x - ux * 7, y: m.y - uy * 7}, r1 = {x: m.x + ux * 7, y: m.y + uy * 7};
        return (
          <g>
            <path d={limbPath(pts.sh, pts.el, m)} stroke={O.arm} strokeWidth={41} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={limbPath(pts.sh, pts.el, m)} stroke={O.armHi} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.32}
              transform={`translate(${side * -9},-4)`} />
            <path d={`M ${r0.x} ${r0.y} L ${r1.x} ${r1.y}`} stroke="#2C3870" strokeWidth={46} strokeLinecap="round" />
            <path d={`M ${m.x - nx * 21} ${m.y - ny * 21} L ${m.x + nx * 21} ${m.y + ny * 21}`} stroke={O.j2} strokeWidth={3.5} strokeLinecap="round" opacity={0.85} />
            <path d={`M ${r1.x - nx * 20} ${r1.y - ny * 20} L ${r1.x + nx * 20} ${r1.y + ny * 20}`} stroke="#45569A" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
          </g>
        );
      })()}
      {hand(pts, side, point, bracelet)}
    </g>
  ) : (outfit === 'tee' || outfit === 'tee30' || outfit === 'bare30') ? (
    <g>{/* kaos lengan pendek: lengan bawah & sebagian lengan atas = kulit, lengan kaos menutup 60 % lengan atas */}
      <path d={limbPath(pts.sh, pts.el, pts.hand)} stroke={C.skin} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={limbPath(pts.sh, pts.el, pts.hand)} stroke={C.skinShade} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.45}
        transform={`translate(${side * 8},2)`} />
      {(() => {
        const m = {x: pts.sh.x + (pts.el.x - pts.sh.x) * 0.62, y: pts.sh.y + (pts.el.y - pts.sh.y) * 0.62};
        const dx = pts.el.x - pts.sh.x, dy = pts.el.y - pts.sh.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
        return (
          <g>
            <path d={`M ${pts.sh.x} ${pts.sh.y} L ${m.x} ${m.y}`} stroke={O.arm} strokeWidth={48} strokeLinecap="round" fill="none" />
            <path d={`M ${m.x - nx * 22} ${m.y - ny * 22} L ${m.x + nx * 22} ${m.y + ny * 22}`} stroke={O.j2} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
            <path d={`M ${pts.sh.x} ${pts.sh.y} L ${m.x} ${m.y}`} stroke={O.armHi} strokeWidth={8} strokeLinecap="round" opacity={0.35} transform={`translate(${side * -10},-4)`} />
          </g>
        );
      })()}
      {hand(pts, side, point, bracelet)}
    </g>
  ) : (
    <g>
      <path d={limbPath(pts.sh, pts.el, pts.hand)} stroke={O.arm} strokeWidth={40} strokeLinecap="round"
        strokeLinejoin="round" fill="none" />
      <path d={limbPath(pts.sh, pts.el, pts.hand)} stroke={O.armHi} strokeWidth={8} strokeLinecap="round"
        strokeLinejoin="round" fill="none" opacity={0.35} transform={`translate(${side * -9},-4)`} />
      {outfit === 'jacket30' && (
        <path d={limbPath(pts.sh, pts.el, {x: pts.el.x + (pts.hand.x - pts.el.x) * 0.82, y: pts.el.y + (pts.hand.y - pts.el.y) * 0.82})} stroke="#F2F4F8" strokeWidth={5} strokeLinecap="round"
          strokeLinejoin="round" fill="none" transform={`translate(${side * 13},0)`} />
      )}
      {hand(pts, side, point, bracelet)}
    </g>
  );

  // ---------- kepala ----------
  const tx = turn * 14; // geser fitur wajah (3/4 view)
  const pitchDY = P.pitch * 26;
  const eyeW = 22;
  const eye = (cx: number, side: -1 | 1) => {
    const lid = clamp(Math.max(X.eye.lid + lidAdd, blink, P.yawn * 0.85, P.sleep));
    const lidB = X.eye.lidB;
    const div = X.eye.div * side * 0.6;
    const ix = (X.eye.dx + glance * glanceK + (lookAt.x + RX.lookX) * 0.8 + div + X.dart * (Math.sin(t * 5.3) > 0.2 ? 0.8 : Math.sin(t * 5.3) < -0.4 ? -0.8 : 0)) * 7;
    const iy = (X.eye.dy + (lookAt.y + RX.lookY) * 0.8) * 4;
    const almond = `M ${-eyeW} 0 Q 0 -17 ${eyeW} 0 Q 0 13 ${-eyeW} 0 Z`;
    const top = -13;
    const lidY = lerp(top, 8, lid);
    const botY = lerp(10, -2, lidB);
    const cid = `${fid}-eye${side}`;
    return (
      <g transform={`translate(${cx + tx},${pitchDY})`}>
        <clipPath id={cid}><path d={almond} /></clipPath>
        <path d={almond} fill={C.white} />
        <g clipPath={`url(#${cid})`}>
          <circle cx={ix} cy={iy + 1} r={11 * X.eye.iris} fill="#4A2B1C" />
          <circle cx={ix} cy={iy + 1} r={6 * X.eye.iris} fill="#120A0A" />
          <circle cx={ix + 4} cy={iy - 3} r={3 * X.eye.iris} fill={C.white} opacity={0.9} />
          {X.sparkle > 0.05 && (
            <g opacity={X.sparkle}>
              <circle cx={ix} cy={iy + 1} r={11 * X.eye.iris} fill="#FF6F91" opacity={0.55} />
              <path transform={`translate(${ix + 3},${iy - 3}) scale(${0.9 + 0.2 * Math.sin(t * 9)})`}
                d="M 0 -8 C 1 -2 2 -1 8 0 C 2 1 1 2 0 8 C -1 2 -2 1 -8 0 C -2 -1 -1 -2 0 -8 Z" fill={C.white} />
              <circle cx={ix - 5} cy={iy + 5} r={2.2} fill={C.white} />
            </g>
          )}
          {X.spiral > 0.05 && (
            <g opacity={X.spiral} transform={`translate(${ix * 0.3},1) rotate(${t * 400 * side})`}>
              <circle r={14} fill={C.white} />
              <path d="M 0 0 m -2 0 a 2 2 0 1 1 4 0 a 5 5 0 1 1 -10 0 a 8 8 0 1 1 16 0 a 11 11 0 1 1 -22 0" stroke={C.plum}
                strokeWidth={2.6} fill="none" />
            </g>
          )}
          <rect x={-30} y={-30} width={60} height={lidY + 30} fill={C.skin} />
          <rect x={-30} y={botY} width={60} height={30} fill={C.skin} />
        </g>
        <path d={`M ${-eyeW - 2} ${Math.min(lidY, 0) + 1} Q 0 ${lidY - 4 - (1 - lid) * 2} ${eyeW + 2} ${Math.min(lidY, 0) + 1}`}
          stroke={C.ink} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  const brow = (cx: number, side: -1 | 1, b: Brow) => (
    <rect x={-22} y={-6} width={44} height={12} rx={6} fill={C.hair}
      transform={`translate(${cx + tx * 1.1},${-34 + b.y + pitchDY}) rotate(${b.rot})`} />
  );

  const mouthShape = (() => {
    if (P.yawn > 0.5) return YAWN;
    if (P.whistle > 0.5 || P.puff > 0.5) return WHISTLE;
    if (!talking || amp < 0.06) return X.mouth;
    if (amp < 0.14) return TALK[0];
    if (amp < 0.26) return TALK[1];
    return TALK[2];
  })();

  const headY = -torsoH - 22 - 96 + P.headDY + bob * 0.5;
  const faceGlowOp = P.faceGlow * (0.55 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23));

  const geo = {cur: pk.cur as string, t: frame, f: frame, AR, AL, torsoH, headY, tx, pitchDY, noProps, noFurn, pelvisY: P.pelvisY, k: propK, ex: ek.cur as string, back: P.back, LR, LL, fid,
    px: pelvis.x, py: pelvis.y, lean: P.lean, liftY: P.liftY, sil, age: pk.first ? 999 : frame - pk.at, prev: pk.prev as string, headTilt: P.headTilt, headS: RX.headS};
  const head = (
    <g transform={`translate(${X.jit * Math.sin(t * 47) * 2.5},${-torsoH}) rotate(${P.headTilt + Math.sin(t * 1.7) * 0.8 + X.jit * Math.sin(t * 39) * 1.5}) scale(${RX.headS}) translate(0,${headY + torsoH})`}>
      {/* telinga */}
      <ellipse cx={-80 + tx * 0.3} cy={8 + pitchDY * 0.5} rx={14} ry={22} fill={C.skinShade} />
      <ellipse cx={80 + tx * 0.3} cy={8 + pitchDY * 0.5} rx={14} ry={22} fill={C.skinShade} />
      {/* wajah oval tirus */}
      <path d="M 0 -96 C 54 -96 82 -60 82 -8 C 82 44 50 88 0 98 C -50 88 -82 44 -82 -8 C -82 -60 -54 -96 0 -96 Z"
        fill={`url(#${fid}-skin)`} />
      {/* blush */}
      <ellipse cx={-48 + tx} cy={34 + pitchDY} rx={16} ry={8} fill={C.red2} opacity={X.blush * 0.32} />
      <ellipse cx={48 + tx} cy={34 + pitchDY} rx={16} ry={8} fill={C.red2} opacity={X.blush * 0.32} />
      {/* marah: rona merah */}
      <path d="M 0 -96 C 54 -96 82 -60 82 -8 C 82 44 50 88 0 98 C -50 88 -82 44 -82 -8 C -82 -60 -54 -96 0 -96 Z"
        fill={C.red1} opacity={X.angry * 0.18} />
      {eye(-34, -1)}
      {eye(34, 1)}
      {brow(-35, -1, X.browR)}
      {brow(35, 1, X.browL)}
      {/* hidung */}
      <path d={`M ${4 + tx * 1.2} ${6 + pitchDY} Q ${12 + tx * 1.2} ${26 + pitchDY} ${0 + tx * 1.2} ${31 + pitchDY} Q ${-6 + tx * 1.2} ${32 + pitchDY} ${-9 + tx * 1.2} ${29 + pitchDY}`}
        stroke={C.skinShade} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      {/* mulut */}
      <g transform={`translate(${tx * 1.1},${56 + pitchDY * 0.9}) scale(1,${RX.mouthSY})`}>
        <path d={mouthShape} fill="#5A1726" />
        {X.teeth > 0.3 && mouthShape === X.mouth && (
          <clipPath id={`${fid}-m`}><path d={mouthShape} /></clipPath>
        )}
        {X.teeth > 0.3 && mouthShape === X.mouth && (
          <rect x={-30} y={-14} width={60} height={11} fill={C.white} opacity={X.teeth} clipPath={`url(#${fid}-m)`} />
        )}
      </g>
      {/* keringat */}
      <path d={`M ${70} ${-40} q 8 14 0 20 q -8 -6 0 -20 Z`} fill={C.mint} opacity={X.sweat * 0.95} />
      {X.panic > 0.05 && [0, 1, 2].map((i) => {
        const ph = (t * 1.8 + i * 0.33) % 1;
        return <path key={i} d={`M ${-74 + i * 70} ${-50 + i * 6 + ph * 60} q 7 12 0 18 q -7 -6 0 -18 Z`} fill={C.mint} opacity={X.panic * (1 - ph)} />;
      })}
      {P.whistle > 0.3 && [0, 1].map((i) => {
        const ph = (t * 0.9 + i * 0.5) % 1;
        return (
          <g key={i} opacity={P.whistle * Math.sin(ph * Math.PI)} transform={`translate(${60 + ph * 70},${40 - ph * 90}) rotate(${-10 + i * 18})`}>
            <ellipse cx={0} cy={0} rx={9} ry={7} fill={C.cream} transform="rotate(-20)" />
            <rect x={6} y={-32} width={4} height={32} fill={C.cream} />
            <path d="M 10 -32 Q 22 -26 18 -14" stroke={C.cream} strokeWidth={4} fill="none" />
          </g>
        );
      })}
      {/* air mata */}
      {X.tears > 0.05 && [-1, 1].map((s) => {
        const ph = ((t * 1.4 + (s > 0 ? 0.5 : 0)) % 1);
        return (
          <g key={s} opacity={X.tears}>
            <path d={`M ${s * 34 + tx - 8} ${12 + pitchDY} Q ${s * 40 + tx} ${40 + pitchDY} ${s * 36 + tx} ${70 + pitchDY}`}
              stroke={C.mint} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
            <circle cx={s * 37 + tx} cy={20 + pitchDY + ph * 70} r={6} fill={C.mint} opacity={1 - ph} />
          </g>
        );
      })}
      {/* rambut hitam belah samping bervolume */}
      <path d={`M -86 -6 C -98 -78 -58 -132 6 -130 C 70 -130 104 -88 90 -14
          C 86 -36 80 -52 70 -60 C 64 -46 58 -44 52 -50 C 30 -34 -4 -44 -24 -70
          C -34 -52 -54 -42 -70 -40 C -76 -32 -82 -20 -86 -6 Z`}
        fill={C.hair} transform={`rotate(${clamp((Plag.headTilt - P.headTilt) * 0.6 + (Plag.lean - P.lean) * 0.4 + Math.sin(t * 2 * Math.PI * 2.4) * P.shake * 3, -8, 8)} 0 -40) translate(${tx * 0.25},${pitchDY * 0.55}) scale(1,${1 + P.pitch * 0.12})`} />
      <path d="M -20 -118 C 10 -126 50 -114 70 -88" stroke="#3A3446" strokeWidth={7} fill="none" strokeLinecap="round"
        opacity={0.8} transform={`translate(${tx * 0.25},${pitchDY * 0.55})`} />
      <path d="M -24 -70 C -14 -96 -6 -110 4 -124" stroke="#2C2734" strokeWidth={4} fill="none" strokeLinecap="round"
        transform={`translate(${tx * 0.25},${pitchDY * 0.55})`} />
      {X.messy > 0.05 && (
        <g opacity={X.messy} fill={C.hair} transform={`translate(${tx * 0.25},${pitchDY * 0.55})`}>
          <path d="M -40 -118 L -58 -158 L -22 -126 Z" /><path d="M 0 -128 L 6 -172 L 22 -128 Z" /><path d="M 40 -116 L 74 -146 L 58 -106 Z" />
          <path d="M -70 -80 L -104 -96 L -78 -62 Z" />
        </g>
      )}
      {P.sleep > 0.5 && [0, 1, 2].map((i) => {
        const ph = (t * 0.6 + i / 3) % 1;
        return (
          <path key={i} d="M -10 -10 L 10 -10 L -10 10 L 10 10" stroke={C.cream} strokeWidth={5} fill="none" strokeLinejoin="round" strokeLinecap="round"
            opacity={Math.sin(ph * Math.PI)} transform={`translate(${70 + ph * 60},${-110 - ph * 90}) scale(${0.6 + ph * 0.8})`} />
        );
      })}
      {P.shades > 0.5 && (
        <g transform={`translate(${tx},${pitchDY - 2})`}>
          <rect x={-66} y={-16} width={56} height={34} rx={14} fill="#0B0C10" />
          <rect x={10} y={-16} width={56} height={34} rx={14} fill="#0B0C10" />
          <rect x={-12} y={-10} width={24} height={6} rx={3} fill="#0B0C10" />
          <path d="M -58 -10 L -40 -10" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
          <path d="M 18 -10 L 36 -10" stroke="#FFFFFF" strokeWidth={4} opacity={0.5} strokeLinecap="round" />
        </g>
      )}
      {P.puff > 0.5 && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * 46 + tx} cy={40 + pitchDY} rx={20} ry={16} fill={C.skin} stroke={C.skinShade} strokeWidth={2} />)}
      {/* glow HP ke muka */}
      <ellipse cx={0} cy={30} rx={92} ry={90} fill={`url(#${fid}-fglow)`} opacity={faceGlowOp} />
      {/* bengong: spiral kecil */}
      {X.dazed > 0.1 && (
        <g opacity={X.dazed} transform={`translate(${70},${-120}) rotate(${t * 140})`}>
          <path d="M 0 0 m -3 0 a 3 3 0 1 1 6 0 a 6 6 0 1 1 -12 0 a 9 9 0 1 1 18 0" stroke={C.cream}
            strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.85} />
        </g>
      )}
      {/* blank: ikon loading berputar di samping kepala */}
      {X.load > 0.1 && (
        <g opacity={X.load} transform="translate(96,-118)">
          <circle r={34} fill="#10131C" opacity={0.85} />
          {Array.from({length: 8}).map((_, i) => {
            const a = (i / 8) * Math.PI * 2, on = ((i - Math.floor(t * 10)) % 8 + 8) % 8;
            return <circle key={i} cx={Math.cos(a) * 20} cy={Math.sin(a) * 20} r={5} fill="#E8ECF4" opacity={0.2 + on / 9} />;
          })}
        </g>
      )}
      {/* urat marah */}
      {X.angry > 0.1 && (
        <g opacity={X.angry} transform="translate(-58,-92)">
          <path d="M -10 -2 L -3 -2 L -3 -9 M 3 -9 L 3 -2 L 10 -2 M 10 4 L 3 4 L 3 11 M -3 11 L -3 4 L -10 4"
            stroke={C.red2} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}
      {/* tampak belakang (punggung ke kamera): seluruh wajah tertutup rambut bagian belakang kepala */}
      {P.back > 0.5 && (
        <g>
          <path d="M 0 -104 C 60 -104 90 -64 90 -6 C 90 48 56 92 0 100 C -56 92 -90 48 -90 -6 C -90 -64 -60 -104 0 -104 Z" fill={C.hair} />
          <path d="M -46 -60 Q -10 -76 30 -58 M -60 -10 Q -20 -24 24 -8" stroke="#2A2632" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
          <path d="M -40 70 Q 0 92 40 70 L 34 98 Q 0 108 -34 98 Z" fill={C.skinShade} />
        </g>
      )}
      {nkHead(geo, outfit)}
      {spHead(geo)}
      {tdHead(geo)}
      {ppHead(geo)}
      {emHead(geo)}
      {thHead(geo)}
      {ktHead(geo)}
      {csHead(geo)}
      {sbHead(geo)}
      {dpHead(geo)}
      {rjHead(geo)}
    </g>
  );

  const torso = (
    <g>
      {/* leher */}
      <rect x={-21} y={-torsoH - 34} width={42} height={44} rx={12} fill={C.skinShade} />
      {/* jaket bomber */}
      <path d={`M -68 ${-torsoH + 4} Q -86 ${-torsoH + 10} -86 ${-torsoH + 40} L -78 -18 Q -76 -2 -60 -2 L 60 -2
          Q 76 -2 78 -18 L 86 ${-torsoH + 40} Q 86 ${-torsoH + 10} 68 ${-torsoH + 4} Q 0 ${-torsoH - 8} -68 ${-torsoH + 4} Z`}
        fill={`url(#${fid}-jacket)`} />
      {outfit === 'rollshirt' ? (
        <g>{/* kemeja navy berkerah: kerah runcing 2 sisi, plaket kancing, saku dada kiri (kanan layar), jahitan bahu, keliman lengkung di luar celana */}
          {P.back > 0.5 ? (
            <g>
              <path d={`M -40 ${-torsoH + 2} Q 0 ${-torsoH + 14} 40 ${-torsoH + 2} L 36 ${-torsoH - 12} Q 0 ${-torsoH - 4} -36 ${-torsoH - 12} Z`} fill={O.j0} stroke={O.j2} strokeWidth={2.5} />
              <path d={`M -70 ${-torsoH + 42} Q 0 ${-torsoH + 52} 70 ${-torsoH + 42}`} stroke={O.j2} strokeWidth={3} fill="none" opacity={0.7} />
            </g>
          ) : (
            <g>
              <path d={`M -24 ${-torsoH + 2} L 0 ${-torsoH + 40} L 24 ${-torsoH + 2} Z`} fill={C.skinShade} />
              <rect x={-8} y={-torsoH + 30} width={16} height={torsoH - 32} fill="#18203E" />
              <path d={`M -8 ${-torsoH + 30} L -8 -4 M 8 ${-torsoH + 30} L 8 -4`} stroke="#2E3A6C" strokeWidth={2} />
              {[0, 1, 2, 3].map((k) => <circle key={k} cx={0} cy={-torsoH + 46 + k * 34} r={3.6} fill="#D6DAE4" />)}
              {/* kerah runcing */}
              <path d={`M -42 ${-torsoH - 4} L -4 ${-torsoH + 36} L -16 ${-torsoH + 44} L -48 ${-torsoH + 22} Z`} fill={O.j0} stroke={O.j2} strokeWidth={2.5} strokeLinejoin="round" />
              <path d={`M 42 ${-torsoH - 4} L 4 ${-torsoH + 36} L 16 ${-torsoH + 44} L 48 ${-torsoH + 22} Z`} fill={O.j0} stroke={O.j2} strokeWidth={2.5} strokeLinejoin="round" />
              {/* saku dada kiri */}
              <path d={`M 26 ${-torsoH + 62} L 60 ${-torsoH + 62} L 60 ${-torsoH + 98} Q 43 ${-torsoH + 104} 26 ${-torsoH + 98} Z`} fill="none" stroke={O.j2} strokeWidth={3} />
              <path d={`M 26 ${-torsoH + 70} L 60 ${-torsoH + 70}`} stroke={O.j2} strokeWidth={2} opacity={0.7} />
              <path d={`M -44 ${-torsoH + 8} L -74 ${-torsoH + 44} M 44 ${-torsoH + 8} L 74 ${-torsoH + 44}`} stroke={O.j2} strokeWidth={2.5} opacity={0.55} />
            </g>
          )}
          <path d={`M -82 -16 Q -40 -2 0 -10 Q 40 -2 82 -16 L 82 -4 Q 40 10 0 2 Q -40 10 -82 -4 Z`} fill={O.j2} opacity={0.9} />
        </g>
      ) : outfit === 'nightjacket' ? (
        <g>{/* windbreaker navy: kerah berdiri, ritsleting tengah, 2 saku bertutup, list reflektif tipis di dada, keliman elastis */}
          {P.back > 0.5 ? (
            <g>
              <path d={`M -42 ${-torsoH + 2} L 42 ${-torsoH + 2} L 38 ${-torsoH + 22} L -38 ${-torsoH + 22} Z`} fill={O.j2} />
              <path d={`M -82 ${-torsoH * 0.62} L 82 ${-torsoH * 0.62}`} stroke="#9AA6C8" strokeWidth={3} opacity={0.45} />
            </g>
          ) : (
            <g>
              <path d={`M -40 ${-torsoH + 4} L -34 ${-torsoH - 14} Q 0 ${-torsoH - 6} 34 ${-torsoH - 14} L 40 ${-torsoH + 4} Q 0 ${-torsoH + 16} -40 ${-torsoH + 4} Z`} fill={O.j0} stroke={O.j2} strokeWidth={3} />
              <path d={`M 0 ${-torsoH + 8} L 0 -8`} stroke={O.j2} strokeWidth={5} />
              <path d={`M 0 ${-torsoH + 8} L 0 -8`} stroke="#5A6488" strokeWidth={1.6} strokeDasharray="3 4" />
              <rect x={-4} y={-torsoH + 16} width={8} height={16} rx={2} fill="#AEB6CC" />
              <path d={`M -84 ${-torsoH * 0.6} L -10 ${-torsoH * 0.6} M 10 ${-torsoH * 0.6} L 84 ${-torsoH * 0.6}`} stroke="#9AA6C8" strokeWidth={3.2} opacity={0.5} />
              <path d={`M -66 -66 L -26 -66 L -26 -58 Q -46 -52 -66 -58 Z M 26 -66 L 66 -66 L 66 -58 Q 46 -52 26 -58 Z`} fill={O.j2} />
            </g>
          )}
          <rect x={-80} y={-24} width={160} height={20} rx={9} fill={O.j2} />
        </g>
      ) : outfit === 'batik' ? (
        <g>{/* kemeja batik navy: motif parang (pita diagonal) + kawung (4 kelopak) emas-biru, kerah runcing, plaket kancing, keliman */}
          <clipPath id={`${fid}-bt`}><path d={`M -68 ${-torsoH + 4} Q -86 ${-torsoH + 10} -86 ${-torsoH + 40} L -78 -18 Q -76 -2 -60 -2 L 60 -2 Q 76 -2 78 -18 L 86 ${-torsoH + 40} Q 86 ${-torsoH + 10} 68 ${-torsoH + 4} Q 0 ${-torsoH - 8} -68 ${-torsoH + 4} Z`} /></clipPath>
          <g clipPath={`url(#${fid}-bt)`}>
            {Array.from({length: 9}).map((_, i) => (
              <path key={i} d={`M ${-140 + i * 40} ${-torsoH - 10} L ${-40 + i * 40} 10`} stroke="#3E5092" strokeWidth={9} opacity={0.75} />
            ))}
            {Array.from({length: 9}).map((_, i) => (
              <path key={`g${i}`} d={`M ${-128 + i * 40} ${-torsoH - 10} L ${-28 + i * 40} 10`} stroke="#C9A35A" strokeWidth={2.5} opacity={0.8} strokeDasharray="10 8" />
            ))}
            {Array.from({length: 12}).map((_, i) => {
              const cx = -60 + (i % 4) * 40 + (Math.floor(i / 4) % 2) * 20, cy = -torsoH + 40 + Math.floor(i / 4) * 46;
              return <g key={`k${i}`} transform={`translate(${cx},${cy})`}>{[0, 90, 180, 270].map((a) => <ellipse key={a} cx={0} cy={-7} rx={4.5} ry={7} fill="#C9A35A" opacity={0.85} transform={`rotate(${a + 45})`} />)}<circle r={2.4} fill="#E8D6A0" /></g>;
            })}
          </g>
          {P.back > 0.5 ? (
            <path d={`M -40 ${-torsoH + 2} Q 0 ${-torsoH + 16} 40 ${-torsoH + 2}`} stroke="#151C38" strokeWidth={12} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <path d={`M -26 ${-torsoH + 2} Q 0 ${-torsoH + 26} 26 ${-torsoH + 2} Z`} fill={C.skinShade} />
              <path d={`M -36 ${-torsoH - 2} L -6 ${-torsoH + 34} L -14 ${-torsoH + 6} Z M 36 ${-torsoH - 2} L 6 ${-torsoH + 34} L 14 ${-torsoH + 6} Z`} fill="#131A33" stroke="#C9A35A" strokeWidth={2} />
              <rect x={-9} y={-torsoH + 30} width={18} height={torsoH - 34} fill="#1A2244" />
              {[0, 1, 2, 3].map((k) => <circle key={k} cx={0} cy={-torsoH + 44 + k * 34} r={4} fill="#E8D6A0" />)}
            </g>
          )}
          <path d={`M -80 -14 Q 0 -4 80 -14`} stroke="#0E1430" strokeWidth={5} fill="none" opacity={0.8} />
        </g>
      ) : outfit === 'henley' ? (
        <g>{/* kaos henley navy lengan panjang: kerah rib bulat, plaket 3 kancing, jahitan bahu raglan tipis, keliman rib */}
          {P.back > 0.5 ? (
            <path d={`M -34 ${-torsoH + 4} Q 0 ${-torsoH + 14} 34 ${-torsoH + 4}`} stroke="#2A3560" strokeWidth={9} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <path d={`M -30 ${-torsoH + 2} Q 0 ${-torsoH + 30} 30 ${-torsoH + 2} Z`} fill={C.skinShade} />
              <path d={`M -34 ${-torsoH + 2} Q 0 ${-torsoH + 36} 34 ${-torsoH + 2}`} stroke="#2A3560" strokeWidth={10} fill="none" strokeLinecap="round" />
              <rect x={-9} y={-torsoH + 22} width={18} height={56} rx={4} fill="#18203E" stroke="#2A3560" strokeWidth={2.5} />
              {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={-torsoH + 34 + k * 16} r={3.6} fill="#C9CED8" />)}
              <path d={`M -40 ${-torsoH + 6} L -72 ${-torsoH + 44} M 40 ${-torsoH + 6} L 72 ${-torsoH + 44}`} stroke="#131A33" strokeWidth={3} opacity={0.6} />
            </g>
          )}
          <rect x={-80} y={-26} width={160} height={22} rx={9} fill="#18203E" />
          {Array.from({length: 16}).map((_, i) => <line key={i} x1={-70 + i * 9.3} y1={-23} x2={-70 + i * 9.3} y2={-7} stroke="#2A3560" strokeWidth={2.2} />)}
        </g>
      ) : (outfit === 'tee30' || outfit === 'bare30') ? (
        <g>{/* kaos abu muda: kerah ringer abu tua, saku dada kiri, jahitan bahu, keliman bawah */}
          {P.back > 0.5 ? (
            <path d={`M -34 ${-torsoH + 4} Q 0 ${-torsoH + 14} 34 ${-torsoH + 4}`} stroke="#5E6470" strokeWidth={9} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <path d={`M -30 ${-torsoH + 2} Q 0 ${-torsoH + 34} 30 ${-torsoH + 2} Z`} fill={C.skinShade} />
              <path d={`M -34 ${-torsoH + 2} Q 0 ${-torsoH + 40} 34 ${-torsoH + 2}`} stroke="#5E6470" strokeWidth={10} fill="none" strokeLinecap="round" />
              <rect x={24} y={-torsoH * 0.66} width={34} height={36} rx={5} fill={O.j1} stroke={O.j2} strokeWidth={3} />
              <path d={`M 24 ${-torsoH * 0.66 + 8} L 58 ${-torsoH * 0.66 + 8}`} stroke={O.j2} strokeWidth={2.5} opacity={0.8} />
              <path d={`M -52 ${-torsoH * 0.5} Q -36 ${-torsoH * 0.44} -22 ${-torsoH * 0.48}`} stroke={O.j2} strokeWidth={3.5} fill="none" opacity={0.5} strokeLinecap="round" />
            </g>
          )}
          <path d={`M -80 -16 Q 0 -6 80 -16`} stroke={O.j2} strokeWidth={5} fill="none" opacity={0.8} />
        </g>
      ) : outfit === 'jacket30' ? (
        <g>{/* jaket olahraga zip: kerah berdiri, ritsleting tengah, panel bahu putih, rib pinggang */}
          {P.back > 0.5 ? (
            <path d={`M -40 ${-torsoH + 2} L 40 ${-torsoH + 2} L 36 ${-torsoH + 20} L -36 ${-torsoH + 20} Z`} fill={O.j2} />
          ) : (
            <g>
              <path d={`M -38 ${-torsoH - 4} L -26 ${-torsoH + 26} L 0 ${-torsoH + 40} L 26 ${-torsoH + 26} L 38 ${-torsoH - 4} Z`} fill={O.j2} stroke="#0B2128" strokeWidth={3} />
              <path d={`M 0 ${-torsoH + 38} L 0 -6`} stroke="#C9CED8" strokeWidth={4} />
              <rect x={-4} y={-torsoH * 0.6} width={8} height={18} rx={3} fill="#E9ECF2" />
              <path d={`M -80 ${-torsoH + 30} Q -50 ${-torsoH + 6} -34 ${-torsoH + 2} M 80 ${-torsoH + 30} Q 50 ${-torsoH + 6} 34 ${-torsoH + 2}`} stroke="#F2F4F8" strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          )}
          <rect x={-78} y={-28} width={156} height={26} rx={10} fill={O.j2} />
        </g>
      ) : outfit === 'tee' ? (
        P.back > 0.5 ? (
          <g>{/* kaos tampak belakang: kerah belakang + jahitan bahu + keliman bawah */}
            <path d={`M -34 ${-torsoH + 4} Q 0 ${-torsoH + 14} 34 ${-torsoH + 4}`} stroke="#3A3E47" strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d={`M -80 -16 Q 0 -6 80 -16`} stroke={O.j2} strokeWidth={5} fill="none" opacity={0.8} />
          </g>
        ) : (
          <g>{/* kaos crew neck abu tua: kerah rib, lipatan dada, keliman bawah longgar, noda keringat tipis di dada saat marah */}
            <path d={`M -30 ${-torsoH + 2} Q 0 ${-torsoH + 34} 30 ${-torsoH + 2} Z`} fill={C.skinShade} />
            <path d={`M -34 ${-torsoH + 2} Q 0 ${-torsoH + 40} 34 ${-torsoH + 2}`} stroke="#3A3E47" strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d={`M -52 ${-torsoH * 0.6} Q -30 ${-torsoH * 0.52} -16 ${-torsoH * 0.58} M 54 ${-torsoH * 0.42} Q 34 ${-torsoH * 0.36} 22 ${-torsoH * 0.44}`} stroke={O.j2} strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" />
            <path d={`M -80 -16 Q 0 -6 80 -16`} stroke={O.j2} strokeWidth={5} fill="none" opacity={0.8} />
            <path d={`M -80 -26 Q 0 -16 80 -26`} stroke={O.j0} strokeWidth={3} fill="none" opacity={0.5} />
          </g>
        )
      ) : outfit === 'homewear' ? (
        P.back > 0.5 ? (
          <g>
            {/* hoodie tampak BELAKANG: tudung terlipat besar di punggung atas + rib pinggang */}
            <path d={`M -62 ${-torsoH + 2} Q -70 ${-torsoH + 96} 0 ${-torsoH + 112} Q 70 ${-torsoH + 96} 62 ${-torsoH + 2} Q 0 ${-torsoH + 22} -62 ${-torsoH + 2} Z`} fill="#1A2550" />
            <path d={`M -48 ${-torsoH + 14} Q 0 ${-torsoH + 96} 48 ${-torsoH + 14}`} stroke="#3A4C8A" strokeWidth={4} fill="none" opacity={0.7} />
            <rect x={-78} y={-30} width={156} height={30} rx={12} fill={O.cuff} />
            {Array.from({length: 15}).map((_, i) => <line key={i} x1={-68 + i * 9.7} y1={-26} x2={-68 + i * 9.7} y2={-4} stroke={O.j2} strokeWidth={2.5} opacity={0.6} />)}
          </g>
        ) : (
          <g>
            {/* hoodie rumahan: kaos tidur abu di leher, tudung terlipat di belakang leher, tali hoodie berayun, kantong kanguru, rib pinggang */}
            <path d={`M -26 ${-torsoH + 2} Q 0 ${-torsoH + 30} 26 ${-torsoH + 2} Z`} fill="#8E95A6" />
            <path d={`M -46 ${-torsoH + 4} Q -56 ${-torsoH + 30} -30 ${-torsoH + 40} Q 0 ${-torsoH + 50} 30 ${-torsoH + 40} Q 56 ${-torsoH + 30} 46 ${-torsoH + 4}`}
              stroke="#3C4E8E" strokeWidth={13} fill="none" strokeLinecap="round" />
            {[-1, 1].map((sd) => {
              const sw2 = Math.sin(t * 2.1 + sd) * 4;
              return (
                <g key={sd}>
                  <path d={`M ${sd * 14} ${-torsoH + 40} Q ${sd * 16 + sw2} ${-torsoH + 80} ${sd * 12 + sw2 * 1.6} ${-torsoH + 108}`} stroke="#D8DCE6" strokeWidth={4.5} fill="none" strokeLinecap="round" />
                  <rect x={sd * 12 + sw2 * 1.6 - 3.5} y={-torsoH + 106} width={7} height={13} rx={3} fill="#AEB4C2" />
                </g>
              );
            })}
            <path d={`M -54 -34 L -40 ${-torsoH * 0.44} Q 0 ${-torsoH * 0.48} 40 ${-torsoH * 0.44} L 54 -34 Z`} fill="#1F2B56" stroke="#3A4B88" strokeWidth={3} />
            <path d={`M -44 ${-torsoH * 0.4} L -50 -38 M 44 ${-torsoH * 0.4} L 50 -38`} stroke="#121A38" strokeWidth={5} strokeLinecap="round" />
            <rect x={-78} y={-30} width={156} height={30} rx={12} fill={O.cuff} />
            {Array.from({length: 15}).map((_, i) => <line key={i} x1={-68 + i * 9.7} y1={-26} x2={-68 + i * 9.7} y2={-4} stroke={O.j2} strokeWidth={2.5} opacity={0.6} />)}
          </g>
        )
      ) : P.back > 0.5 && outfit !== 'koko' ? (
        <g>
          {/* bomber tampak BELAKANG: kerah rib, jahitan tengah, panel bahu, rib pinggang (tanpa resleting/kantong) */}
          <path d={`M -40 ${-torsoH + 2} Q 0 ${-torsoH + 16} 40 ${-torsoH + 2}`} stroke={C.navyLight} strokeWidth={12} fill="none" strokeLinecap="round" />
          <line x1={0} y1={-torsoH + 16} x2={0} y2={-30} stroke={C.navyDark} strokeWidth={3} opacity={0.7} />
          <path d={`M -80 ${-torsoH + 44} Q 0 ${-torsoH + 64} 80 ${-torsoH + 44}`} stroke={C.navyDark} strokeWidth={4} fill="none" opacity={0.6} />
          <rect x={-78} y={-30} width={156} height={30} rx={12} fill={C.navyLight} />
          {Array.from({length: 15}).map((_, i) => (
            <line key={i} x1={-68 + i * 9.7} y1={-26} x2={-68 + i * 9.7} y2={-4} stroke={C.navy} strokeWidth={2.5} opacity={0.7} />
          ))}
        </g>
      ) : outfit === 'koko' ? (
        <g>
          {/* baju koko putih akad: kerah shanghai, plaket bordir krem-emas, 3 kancing, kantong dada, bordir lengan */}
          <path d={`M -30 ${-torsoH + 4} Q 0 ${-torsoH + 16} 30 ${-torsoH + 4} L 30 ${-torsoH - 8} Q 0 ${-torsoH + 2} -30 ${-torsoH - 8} Z`} fill="#E9E4D8" />
          <rect x={-14} y={-torsoH + 8} width={28} height={110} rx={6} fill="#F6F2E9" stroke="#D9C9A0" strokeWidth={3} />
          {Array.from({length: 9}).map((_, i) => (
            <path key={i} d={`M -9 ${-torsoH + 16 + i * 11} q 9 -5 18 0`} stroke="#CDB57A" strokeWidth={2} fill="none" opacity={0.85} />
          ))}
          {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={-torsoH + 24 + k * 32} r={4} fill="#B89A5A" />)}
          <path d={`M 30 ${-torsoH * 0.62} l 34 0 l 0 30 l -34 0 Z`} fill="none" stroke="#D6D1C6" strokeWidth={3} />
          <path d={`M -86 ${-torsoH + 40} Q -40 ${-torsoH + 60} -20 ${-torsoH + 30}`} stroke="#E4DCC8" strokeWidth={3} fill="none" opacity={0.6} />
          <path d={`M -78 -14 Q 0 -4 78 -14`} stroke="#D6D1C6" strokeWidth={4} fill="none" />
        </g>
      ) : outfit === 'groom' ? (
        <g>
          {/* kemeja putih + dasi kupu-kupu + kerah jas (lapel) + kancing + bunga di saku */}
          <path d={`M -30 ${-torsoH + 2} L 0 ${-torsoH + 96} L 30 ${-torsoH + 2} Z`} fill="#F4F1EA" />
          <path d={`M -30 ${-torsoH + 2} L -8 ${-torsoH + 18} L -2 ${-torsoH + 6} Z M 30 ${-torsoH + 2} L 8 ${-torsoH + 18} L 2 ${-torsoH + 6} Z`} fill="#DCD8CF" />
          <path d={`M -16 ${-torsoH + 14} L -2 ${-torsoH + 22} L -16 ${-torsoH + 30} Z M 16 ${-torsoH + 14} L 2 ${-torsoH + 22} L 16 ${-torsoH + 30} Z`} fill="#121420" />
          <rect x={-5} y={-torsoH + 17} width={10} height={10} rx={3} fill="#121420" />
          <path d={`M -34 ${-torsoH + 2} L -2 ${-torsoH + 100} L -20 ${-torsoH + 60} L -48 ${-torsoH + 30} Z`} fill={O.j0} />
          <path d={`M 34 ${-torsoH + 2} L 2 ${-torsoH + 100} L 20 ${-torsoH + 60} L 48 ${-torsoH + 30} Z`} fill={O.j0} />
          {[0, 1].map((k) => <circle key={k} cx={0} cy={-torsoH + 112 + k * 30} r={4.5} fill="#0E1018" />)}
          <line x1={0} y1={-torsoH + 100} x2={0} y2={-6} stroke={O.j2} strokeWidth={3} />
          <g transform={`translate(-46,${-torsoH + 52})`}>
            {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-7} rx={5} ry={8} fill="#FFFFFF" transform={`rotate(${r})`} />)}
            <circle r={4} fill="#F2C94C" />
            <path d="M 2 8 L 8 18" stroke="#6E9E5A" strokeWidth={3} />
          </g>
          <path d={`M -58 ${-torsoH * 0.36} l 28 0`} stroke={O.j2} strokeWidth={4} strokeLinecap="round" />
          <rect x={-74} y={-16} width={148} height={16} rx={6} fill={O.j1} />
        </g>
      ) : (
        <g>
      {/* kaos dalam */}
        <path d={`M -24 ${-torsoH + 2} Q 0 ${-torsoH + 36} 24 ${-torsoH + 2} Z`} fill={C.plum} />
        {/* kerah rib */}
        <path d={`M -34 ${-torsoH + 2} Q 0 ${-torsoH + 44} 34 ${-torsoH + 2}`} stroke={C.navyLight} strokeWidth={10}
          fill="none" strokeLinecap="round" />
        {/* resleting */}
        <line x1={3} y1={-torsoH + 30} x2={3} y2={-26} stroke={C.navyDark} strokeWidth={4} />
        <rect x={-1} y={-torsoH + 60} width={9} height={16} rx={3} fill={C.cream} opacity={0.8} />
        {/* kantong */}
        <path d={`M -58 ${-torsoH * 0.38} l 22 -22`} stroke={C.navyDark} strokeWidth={5} strokeLinecap="round" />
        <path d={`M 58 ${-torsoH * 0.38} l -22 -22`} stroke={C.navyDark} strokeWidth={5} strokeLinecap="round" />
        {/* rib pinggang */}
        <rect x={-78} y={-30} width={156} height={30} rx={12} fill={C.navyLight} />
        {Array.from({length: 15}).map((_, i) => (
          <line key={i} x1={-68 + i * 9.7} y1={-26} x2={-68 + i * 9.7} y2={-4} stroke={C.navy} strokeWidth={2.5} opacity={0.7} />
        ))}
          </g>
      )}
    </g>
  );

  const legsSvg = (
    <g>
      {[LR, LL].map((L, i) => (
        <g key={i}>
          <path d={limbPath(L.hip, L.knee, L.foot)} stroke={O.pants} strokeWidth={46} strokeLinecap="round"
            strokeLinejoin="round" fill="none" />
          <path d={limbPath(L.hip, L.knee, L.foot)} stroke={O.pantsLine} strokeWidth={6} strokeLinecap="round"
            strokeLinejoin="round" fill="none" opacity={0.4} transform={`translate(${i ? -12 : 12},0)`} />
          {(outfit === 'tee30' || outfit === 'jacket30' || outfit === 'bare30') && [5, 13].map((o) => (
            <path key={o} d={limbPath(L.hip, L.knee, outfit === 'bare30' ? {x: L.knee.x + (L.foot.x - L.knee.x) * 0.72, y: L.knee.y + (L.foot.y - L.knee.y) * 0.72} : L.foot)}
              stroke="#E9ECF2" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" fill="none" transform={`translate(${(i ? 1 : -1) * (o + 6)},0)`} />
          ))}
          {outfit === 'bare30' && (
            <circle cx={L.knee.x + (L.foot.x - L.knee.x) * 0.72} cy={L.knee.y + (L.foot.y - L.knee.y) * 0.72} r={25} fill="#2E323C" stroke="#14161C" strokeWidth={3} />
          )}
          {(outfit === 'homewear' || outfit === 'tee') && (
            <path d={limbPath(L.hip, L.knee, L.foot)} stroke={outfit === 'tee' ? '#5C616C' : '#C9CEDA'} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.8}
              transform={`translate(${i ? 17 : -17},0)`} />
          )}
        </g>
      ))}
      <rect x={-62} y={pelvis.y - 22} width={124} height={44} rx={18} fill={O.pants} />
      {shoe(LR.foot, LR.a2, -1)}
      {shoe(LL.foot, LL.a2, 1)}
    </g>
  );

  const phoneInHand = P.holdPhoneL > 0.5 && (
    <g transform={`translate(${AL.hand.x - 8},${AL.hand.y - 34}) rotate(-8)`}>
      <PhoneBody w={46} h={86} glow={1} color={phoneColor} back />
    </g>
  );

  const crossed = pk.cur === 'arms_crossed' || pk.cur === 'frosty_at_dinner';
  const cur = pk.cur as string;
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  // ---- props (ikut pose) ----
  const capeSvg = P.cape > 0.5 && (
    <g transform={`translate(0,${P.capeFall * (torsoH + P.pelvisY - 30)}) rotate(${P.capeFall * 8})`} opacity={1 - P.capeFall * 0.15}>
      <path d={`M -64 ${-torsoH + 18} C -110 ${-torsoH * 0.3} ${-130 - Math.sin(t * 6) * 10} 120 ${-120 - Math.sin(t * 6) * 14} ${200 - P.capeFall * 150}
          Q 0 ${222 - P.capeFall * 160 + Math.sin(t * 5) * 8} ${120 + Math.sin(t * 6 + 1) * 14} ${200 - P.capeFall * 150}
          C ${130 + Math.sin(t * 6) * 10} 120 110 ${-torsoH * 0.3} 64 ${-torsoH + 18} Z`} fill="#C62F3E" />
      <path d={`M -64 ${-torsoH + 18} C -100 ${-torsoH * 0.3} -110 100 -96 ${190 - P.capeFall * 150}`} stroke="#8E1B2C" strokeWidth={10} fill="none" opacity={0.6} />
    </g>
  );
  const weightSvg = cur === 'carrying_weight' && (
    <g transform={`translate(0,${-torsoH - 205})`}>
      {/* karung berat di pundak (di belakang kepala), simbol barbel */}
      <path d="M -150 40 C -170 -40 -120 -120 -40 -126 C -20 -150 20 -150 40 -126 C 120 -120 170 -40 150 40 C 120 110 -120 110 -150 40 Z" fill="#8A6A4A" />
      <path d="M -40 -126 C -20 -110 20 -110 40 -126" stroke="#6E5238" strokeWidth={10} fill="none" strokeLinecap="round" />
      <ellipse cx={-60} cy={-50} rx={60} ry={30} fill="#A88560" opacity={0.55} />
      <g transform="translate(0,-40)">
        <rect x={-62} y={-7} width={124} height={14} rx={7} fill="#2A2228" />
        {[-62, -46, 46, 62].map((x, i) => <rect key={i} x={x - 7} y={i % 3 === 0 ? -28 : -22} width={14} height={i % 3 === 0 ? 56 : 44} rx={5} fill="#3A3238" />)}
      </g>
    </g>
  );
  const bookSvg = cur === 'reading_focused' && (
    <g transform={`translate(${mid.x},${mid.y - 20})`}>
      <path d="M 0 -50 C -30 -60 -64 -58 -80 -50 L -80 50 C -64 42 -30 42 0 52 Z" fill={C.teal} />
      <path d="M 0 -50 C 30 -60 64 -58 80 -50 L 80 50 C 64 42 30 42 0 52 Z" fill="#3F8C85" />
      <rect x={-3} y={-52} width={6} height={104} fill="#2E6E68" />
    </g>
  );
  const guitarSvg = cur === 'playing_guitar' && (
    <g transform={`translate(30,-60) rotate(-32)`}>
      <rect x={-12} y={-250} width={24} height={200} rx={6} fill="#6E4A2E" />
      <rect x={-18} y={-276} width={36} height={34} rx={8} fill="#5A3A22" />
      <path d="M 0 -60 C -70 -60 -78 0 -50 30 C -86 70 -60 130 0 130 C 60 130 86 70 50 30 C 78 0 70 -60 0 -60 Z" fill={C.amber} />
      <circle cx={0} cy={40} r={22} fill="#3A2416" />
      {[-6, -2, 2, 6].map((x) => <line key={x} x1={x} y1={-270} x2={x} y2={100} stroke={C.cream} strokeWidth={1.5} opacity={0.7} />)}
    </g>
  );
  const dumbbellSvg = cur === 'workout' && (
    <g transform={`translate(${AR.hand.x},${AR.hand.y}) rotate(${-AR.a2 + 90})`}>
      <rect x={-46} y={-6} width={92} height={12} rx={6} fill="#5A5258" />
      {[-46, 46].map((x) => <rect key={x} x={x - 12} y={-26} width={24} height={52} rx={8} fill="#2A2228" />)}
    </g>
  );
  const scissorsSvg = cur === 'holding_scissors' && (() => {
    const open = 14 + Math.max(0, Math.sin(t * 2 * Math.PI * 1.6)) * 18 * P.snip;
    return (
      <g transform={`translate(${AL.hand.x + 6},${AL.hand.y - 22}) rotate(-30)`}>
        <g transform={`rotate(${-open / 2})`}><path d="M 0 0 L 6 -90 L 12 -88 L 8 0 Z" fill="#D9D2DA" /><circle cx={-6} cy={22} r={16} fill="none" stroke={C.red1} strokeWidth={8} /></g>
        <g transform={`rotate(${open / 2})`}><path d="M 0 0 L -6 -90 L -12 -88 L -8 0 Z" fill="#C9C1C6" /><circle cx={6} cy={22} r={16} fill="none" stroke={C.red1} strokeWidth={8} /></g>
        <circle r={5} fill="#5A5258" />
      </g>
    );
  })();
  const diceSvg = P.dice > 0.5 && (() => {
    const k = (t * 1.4) % 1;
    return (
      <g>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${AL.hand.x + 10 + i * 30 + k * 40},${AL.hand.y - 50 - Math.sin(k * Math.PI) * 70 + i * 16}) rotate(${k * 540 + i * 40})`}>
            <rect x={-15} y={-15} width={30} height={30} rx={6} fill="#F7F3EA" stroke="#C9C1B4" strokeWidth={2} />
            {[[-7, -7], [7, 7], [0, 0]].slice(0, i + 2).map(([x, y], j) => <circle key={j} cx={x} cy={y} r={3.2} fill="#C0262E" />)}
          </g>
        ))}
      </g>
    );
  })();
  const wheelSvg = cur === 'steering_wheel' && (
    <g transform={`translate(${mid.x},${mid.y + 4}) rotate(${Math.sin(t * 0.8) * 6})`}>
      <circle r={92} fill="none" stroke="#2A2228" strokeWidth={22} />
      <circle r={26} fill="#3A3238" />
      {[90, 210, 330].map((a) => <rect key={a} x={-8} y={0} width={16} height={74} rx={6} fill="#3A3238" transform={`rotate(${a})`} />)}
    </g>
  );
  // selimut menyelubungi pundak (di belakang lengan yang memeluk badan) + garis menggigil
  const blanketSvg = cur === 'shaking_cold' && (
    <g>
      <path d={`M -30 ${-torsoH - 6} Q -110 ${-torsoH - 10} -116 ${-torsoH + 60} L -104 -10 Q -60 6 -40 -6 L -36 ${-torsoH + 40} Z`} fill="#B85C7A" />
      <path d={`M 30 ${-torsoH - 6} Q 110 ${-torsoH - 10} 116 ${-torsoH + 60} L 104 -10 Q 60 6 40 -6 L 36 ${-torsoH + 40} Z`} fill="#A24E6B" />
      {[-1, 1].map((sd) => [0, 1].map((k) => (
        <path key={`${sd}${k}`} d={`M ${sd * (138 + k * 14)} ${-torsoH + 30 + k * 40} q ${sd * 8} 10 0 20 q ${-sd * 8} 10 0 20`} stroke={C.cream}
          strokeWidth={4} fill="none" opacity={0.55 + 0.4 * Math.sin(t * 20 + k)} />
      )))}
    </g>
  );

  // ---- props video 30 hari 16:9 (baru) ----
  const chalkSvg = cur === 'tally_marks_on_wall' && (
    <g transform={`translate(${AL.hand.x},${AL.hand.y - 18}) rotate(-30)`}><rect x={-6} y={-40} width={12} height={40} rx={3} fill="#F4F1EA" /></g>
  );
  const balloonBarbell = cur === 'lifting_balloon_barbell' && (
    <g transform={`translate(${mid.x},${mid.y - 10 + Math.sin(t * 2.2) * 6}) rotate(${Math.sin(t * 1.3) * 3})`}>
      <rect x={-260} y={-7} width={520} height={14} rx={7} fill="#C9CED8" />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 250},0)`}>
          <ellipse rx={62} ry={74} fill="#E84A6A" />
          <ellipse cx={-18} cy={-26} rx={16} ry={24} fill="#FFFFFF" opacity={0.45} />
          <path d="M 0 74 l -8 12 l 16 0 Z" fill="#C0304E" />
        </g>
      ))}
    </g>
  );
  const umbrellaSvg = cur === 'slumped_on_bench_with_umbrella' && (
    <g transform={`translate(${AL.hand.x},${AL.hand.y}) rotate(34)`}>
      <path d="M 0 0 L 0 -230" stroke="#3A3F4E" strokeWidth={8} />
      <path d="M -26 -60 Q -4 -170 0 -240 Q 6 -170 26 -60 Z" fill="#2E5A7A" />
      <path d="M 0 0 Q 0 26 -20 26" stroke="#3A3F4E" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
  const bowSvg = cur === 'archery_draw' && (() => {
    const bx = AR.hand.x, by = AR.hand.y, sx = AL.hand.x, sy = AL.hand.y;
    return (
      <g>
        <path d={`M ${bx + 14} ${by - 150} Q ${bx - 70} ${by} ${bx + 14} ${by + 150}`} stroke="#8A5A2E" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d={`M ${bx + 14} ${by - 150} L ${sx} ${sy} L ${bx + 14} ${by + 150}`} stroke="#F2EEE6" strokeWidth={2.5} fill="none" />
        <line x1={sx} y1={sy} x2={bx - 60} y2={by} stroke="#C9A06A" strokeWidth={6} />
        <path d={`M ${bx - 60} ${by} l 22 -10 l 0 20 Z`} fill="#C9CED8" />
        <path d={`M ${sx + 6} ${sy} l 18 -10 M ${sx + 6} ${sy} l 18 10`} stroke="#E84A4A" strokeWidth={5} />
      </g>
    );
  })();
  const batonSvg = cur === 'grabbing_relay_baton' && (
    <g transform={`translate(${AL.hand.x},${AL.hand.y - 10}) rotate(-12)`}>
      <circle r={44} fill="#FFD166" opacity={0.25} />
      <rect x={-12} y={-70} width={24} height={110} rx={10} fill="#FFD166" />
      <rect x={-12} y={-70} width={24} height={20} rx={8} fill="#FFF4E0" />
    </g>
  );
  const keySvg = cur === 'locking_drawer' && (
    <g transform={`translate(${AL.hand.x + 10},${AL.hand.y + 6}) rotate(${-20 + Math.sin(t * 6) * 25})`}>
      <circle r={12} fill="none" stroke="#E3C66A" strokeWidth={6} /><rect x={8} y={-3} width={30} height={6} fill="#E3C66A" />
    </g>
  );
  const kiteString = cur === 'flying_kite' && (
    <path d={`M ${AL.hand.x} ${AL.hand.y - 10} Q ${AL.hand.x + 300} ${AL.hand.y - 200 + Math.sin(t * 2) * 20} ${AL.hand.x + 520} ${AL.hand.y - 700}`}
      stroke="#F2EEE6" strokeWidth={2.5} fill="none" opacity={0.9} />
  );

  // ---- props video otak bodoh ----
  // roda hamster: lingkaran besar di belakang badan, jeruji berputar (karakter lari di dasar roda)
  const hamsterSvg = cur === 'running_hamster_wheel' && (
    <g transform="translate(0,-250)">
      <circle r={262} fill="none" stroke="#C9CED8" strokeWidth={16} opacity={0.9} />
      <circle r={244} fill="none" stroke="#8A90A0" strokeWidth={5} opacity={0.7} />
      <g transform={`rotate(${-t * 220})`}>
        {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={0} x2={0} y2={-250} stroke="#8A90A0" strokeWidth={4} opacity={0.45} transform={`rotate(${i * 30})`} />)}
        {Array.from({length: 36}).map((_, i) => <rect key={i} x={-3} y={-262} width={6} height={16} fill="#E8ECF4" opacity={0.8} transform={`rotate(${i * 10})`} />)}
      </g>
      <circle r={22} fill="#5A6170" />
      <path d="M -20 0 L -90 262 M 20 0 L 90 262" stroke="#5A6170" strokeWidth={14} strokeLinecap="round" />
    </g>
  );
  // treadmill: sabuk berjalan + rangka + pegangan di depan
  const treadSvg = cur === 'walking_treadmill' && (
    <g>
      <rect x={-190} y={-4} width={380} height={34} rx={16} fill="#2A2E3A" />
      <rect x={-176} y={0} width={352} height={14} rx={7} fill="#4A5060" />
      {Array.from({length: 14}).map((_, i) => {
        const x = ((i * 28 - t * 160) % 392 + 392) % 392 - 196;
        return <rect key={i} x={x} y={1} width={6} height={12} fill="#6A7080" opacity={Math.abs(x) < 176 ? 1 : 0} />;
      })}
      <path d="M 170 2 L 214 -250 L 150 -262" stroke="#5A6170" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={150} y={-300} width={84} height={50} rx={10} fill="#2A2E3A" />
      <rect x={160} y={-292} width={64} height={22} rx={5} fill="#FF4A3A" opacity={0.75 + 0.2 * Math.sin(t * 5)} />
    </g>
  );
  // rantai dari pergelangan kanan ke HP di tangan kiri
  const chainSvg = cur === 'chained_to_phone' && (() => {
    const a = {x: AR.hand.x, y: AR.hand.y}, b = {x: AL.hand.x, y: AL.hand.y - 30};
    const n = 9;
    return (
      <g>
        {Array.from({length: n}).map((_, i) => {
          const k = (i + 0.5) / n;
          const x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * 34 + Math.sin(t * 9 + i) * 2;
          const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
          return <ellipse key={i} cx={x} cy={y} rx={13} ry={7} fill="none" stroke={i % 2 ? '#B8BEC9' : '#E3E7EE'} strokeWidth={5} transform={`rotate(${ang + (i % 2) * 90},${x},${y})`} />;
        })}
        <rect x={a.x - 16} y={a.y - 12} width={32} height={22} rx={6} fill="#9AA0AC" stroke="#E3E7EE" strokeWidth={3} />
      </g>
    );
  })();
  // pensil di tangan kiri (belajar)
  const pencilSvg = cur === 'sitting_desk_study' && (
    <g transform={`translate(${AL.hand.x - 6},${AL.hand.y - 10}) rotate(${-30 + Math.sin(t * 9) * 6})`}>
      <rect x={-5} y={-70} width={10} height={64} rx={2} fill="#FFD166" />
      <path d="M -5 -6 L 5 -6 L 0 8 Z" fill="#F1C9A5" />
      <rect x={-5} y={-78} width={10} height={9} rx={2} fill="#FF8FA0" />
    </g>
  );
  // tali boneka dari kedua tangan ke atas (ditarik)
  const stringsSvg = cur === 'puppet_pulled' && (
    <g>
      {[AL.hand, AR.hand].map((h, i) => (
        <line key={i} x1={h.x} y1={h.y} x2={h.x + 60 + i * 30} y2={-900} stroke="#E8ECF4" strokeWidth={2.5} opacity={0.85} />
      ))}
    </g>
  );

  const armsSvg = crossed ? (
    <>
      {arm(AL, 1)}
      {arm(AR, -1, 0, true)}
    </>
  ) : (
    <>
      {P.hideR < 0.5 && arm(AR, -1, P.pointR, true)}
      {P.behind < 0.5 && P.hideL < 0.5 && arm(AL, 1, P.pointL)}
    </>
  );
  const body = (
    <g transform={`translate(0,${P.liftY}) rotate(${P.roll},0,${-P.pelvisY})`}>
    <g>
      {hamsterSvg}
      {spUnder(geo)}
      {tdUnder(geo)}
      {legsSvg}
      {treadSvg}
      <g transform={`translate(${pelvis.x},${pelvis.y}) rotate(${P.lean})`}>
        {capeSvg}
        {nkBack(geo)}
        {tdBack(geo)}
        {P.hideR > 0.5 && arm(AR, -1, 0, true)}
        {P.hideL > 0.5 && arm(AL, 1)}
        {emBack(geo)}
        {P.back >= 0.5 && armsSvg}
        {P.behind > 0.5 && (
          <g>
            <circle cx={AL.hand.x + 10} cy={AL.hand.y - 10} r={70} fill="#FF3B3B" opacity={0.28 + 0.08 * Math.sin(t * 6)} />
            {arm(AL, 1)}
            <g transform={`translate(${AL.hand.x + 4},${AL.hand.y - 30}) rotate(14)`}><PhoneBody w={44} h={82} glow={1} color="#FF3B3B" back /></g>
          </g>
        )}
        {torso}
        {weightSvg}
        {blanketSvg}
        {head}
        {spMid(geo)}
        {tdMid(geo)}
        {ppMid(geo)}
        {emMid(geo)}
        {guitarSvg}
        {wheelSvg}
        {P.back < 0.5 && armsSvg}
        {chains > 0 && <ChainBand torsoH={torsoH} n={chains} t={t} />}
        {phoneInHand}
        {chainSvg}
        {pencilSvg}
        {chalkSvg}
        {balloonBarbell}
        {umbrellaSvg}
        {bowSvg}
        {batonSvg}
        {keySvg}
        {kiteString}
        {stringsSvg}
        {bookSvg}
        {dumbbellSvg}
        {scissorsSvg}
        {diceSvg}
        {nkFront(geo)}
        {spFront(geo)}
        {tdFront(geo)}
        {ppFront(geo)}
        {emFront(geo)}
        {thFront(geo)}
        {ktFront(geo)}
        {csFront(geo)}
        {sbFront(geo)}
        {dpFront(geo)}
        {rjFront(geo)}
        {P.magnifier > 0.5 && (() => {
          const h = AL.hand, lx = 36 + tx, ly = headY + pitchDY + 2 + Math.sin(t * 1.3) * 3;
          const ang = (Math.atan2(h.y - ly, h.x - lx) * 180) / Math.PI;
          return (
            <g opacity={Math.min(1, P.magnifier)}>
              <line x1={lx + Math.cos((ang * Math.PI) / 180) * 46} y1={ly + Math.sin((ang * Math.PI) / 180) * 46} x2={h.x} y2={h.y}
                stroke="#5A3A24" strokeWidth={14} strokeLinecap="round" />
              <circle cx={lx} cy={ly} r={44} fill="#BFE9FF" opacity={0.22} />
              <circle cx={lx} cy={ly} r={44} fill="none" stroke="#2B2F3A" strokeWidth={10} />
              <circle cx={lx} cy={ly} r={44} fill="none" stroke="#C9CED8" strokeWidth={3} />
              <path d={`M ${lx - 24} ${ly - 16} Q ${lx - 14} ${ly - 30} ${lx + 2} ${ly - 32}`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
            </g>
          );
        })()}
      </g>
      {nkBody(geo)}
    </g>
    </g>
  );

  return (
    <g transform={`translate(${x + paceDX * scale},${y}) scale(${scale})${swingA ? ` rotate(${swingA.toFixed(3)},0,${-SWING_PIVOT})` : ''}`}>
      <defs>
        <linearGradient id={`${fid}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.skin} />
          <stop offset="0.65" stopColor={C.skin} />
          <stop offset="1" stopColor={C.skinShade} />
        </linearGradient>
        <linearGradient id={`${fid}-jacket`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={O.j0} />
          <stop offset="0.45" stopColor={O.j1} />
          <stop offset="1" stopColor={O.j2} />
        </linearGradient>
        <radialGradient id={`${fid}-fglow`} cx="0.5" cy="0.75" r="0.7">
          <stop offset="0" stopColor={phoneColor} stopOpacity={0.75} />
          <stop offset="1" stopColor={phoneColor} stopOpacity={0} />
        </radialGradient>
        {sil > 0 && (() => {
          const L = Math.hypot(light.x, light.y) || 1, lx = light.x / L, ly = light.y / L;
          const dk = 1 - 0.72 * sil; // kecerahan sisi gelap
          return (
            <filter id={`${fid}-sil`} x="-40%" y="-30%" width="180%" height="160%" colorInterpolationFilters="sRGB">
              {/* sisi gelap: badan diredam (sedikit kebiruan supaya navy tidak jadi hitam pekat) */}
              <feColorMatrix in="SourceGraphic" type="matrix" values={`${dk * 1.0} 0 0 0 0.012  0 ${dk * 0.95} 0 0 0.012  0 0 ${dk * 1.0} 0 0.028  0 0 0 1 0`} result="dark" />
              {/* pita sisi terang (lebar ±30 px ke arah cahaya): warna asli + hangat, memudar ke dalam */}
              <feOffset in="SourceAlpha" dx={-lx * 38} dy={-ly * 38} result="o1" />
              <feComposite in="SourceAlpha" in2="o1" operator="out" result="band" />
              <feGaussianBlur in="band" stdDeviation={12} result="bandB" />
              <feComposite in="bandB" in2="SourceAlpha" operator="in" result="bandM" />
              <feComponentTransfer in="bandM" result="bandM2"><feFuncA type="linear" slope={1.25 * silLit} /></feComponentTransfer>
              <feColorMatrix in="SourceGraphic" type="matrix" values="1.12 0 0 0 0.06  0 0.98 0 0 0.03  0 0 0.9 0 0.01  0 0 0 1 0" result="warm" />
              <feComposite in="warm" in2="bandM2" operator="in" result="lit" />
              {/* garis rim oranye tipis tepat di tepi + glow */}
              <feOffset in="SourceAlpha" dx={-lx * 4.5} dy={-ly * 4.5} result="o2" />
              <feComposite in="SourceAlpha" in2="o2" operator="out" result="edge" />
              <feGaussianBlur in="edge" stdDeviation={1.1} result="edgeB" />
              <feFlood floodColor={silRim} />
              <feComposite in2="edgeB" operator="in" result="rimO" />
              <feGaussianBlur in="rimO" stdDeviation={7} result="rimG" />
              {/* rim biru dingin tipis di sisi berlawanan (glow biru dari kota / layar) */}
              <feOffset in="SourceAlpha" dx={lx * 3} dy={ly * 1.5} result="o3" />
              <feComposite in="SourceAlpha" in2="o3" operator="out" result="edge3" />
              <feGaussianBlur in="edge3" stdDeviation={1.2} result="edge3B" />
              <feFlood floodColor={silCold} floodOpacity={0.55} />
              <feComposite in2="edge3B" operator="in" result="rimC" />
              <feMerge>
                <feMergeNode in="rimG" />
                <feMergeNode in="dark" />
                <feMergeNode in="lit" />
                <feMergeNode in="rimC" />
                <feMergeNode in="rimO" />
              </feMerge>
            </filter>
          );
        })()}
        <filter id={`${fid}-rim`} x="-35%" y="-25%" width="170%" height="150%" colorInterpolationFilters="sRGB">
          {/* rim kiri-atas (putih hangat) */}
          <feOffset in="SourceAlpha" dx={5} dy={4} result="o1" />
          <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
          <feGaussianBlur in="e1" stdDeviation={1.5} result="e1b" />
          <feFlood floodColor={rimColor} />
          <feComposite in2="e1b" operator="in" result="r1" />
          {/* rim kanan (amber) */}
          <feOffset in="SourceAlpha" dx={-5} dy={2} result="o2" />
          <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
          <feGaussianBlur in="e2" stdDeviation={1.5} result="e2b" />
          <feFlood floodColor={rimColor2} />
          <feComposite in2="e2b" operator="in" result="r2" />
          <feMerge result="rims"><feMergeNode in="r1" /><feMergeNode in="r2" /></feMerge>
          <feGaussianBlur in="rims" stdDeviation={6} result="rimGlow" />
          {/* backlight: siluet melebar + blur amber di belakang badan */}
          <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="dil" />
          <feGaussianBlur in="dil" stdDeviation={16} result="dilB" />
          <feFlood floodColor={rimColor2} floodOpacity={0.42} />
          <feComposite in2="dilB" operator="in" result="back" />
          <feMerge>
            <feMergeNode in="back" />
            <feMergeNode in="rimGlow" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="rims" />
          </feMerge>
        </filter>
      </defs>
      {/* bayangan di lantai */}
      {tdOuterBack(geo, P.liftY)}
      {ppOuterBack(geo)}
      {emOuterBack(geo)}
      {thOuterBack(geo)}
      {ktOuterBack(geo)}
      {csOuterBack(geo, P.liftY)}
      {sbOuterBack(geo)}
      {dpOuterBack(geo)}
      {rjOuterBack(geo)}
      {!noShadow && cur !== 'phone_under_blanket' && <ellipse cx={Math.sin((P.roll * Math.PI) / 180) * 150} cy={6} rx={110 + Math.abs(P.roll) * 2.2} ry={16} fill="#000" opacity={0.28} />}
      <g filter={sil > 0 ? `url(#${fid}-sil)` : rim ? `url(#${fid}-rim)` : undefined}>{body}</g>
      {tdOuterFront(geo, P.liftY)}
      {ppOuterFront(geo)}
      {emOuterFront(geo)}
      {thOuterFront(geo)}
      {ktOuterFront(geo)}
      {csOuterFront(geo, P.liftY)}
      {sbOuterFront(geo)}
      {dpOuterFront(geo)}
      {rjOuterFront(geo)}
    </g>
  );
};
