export interface GridDownCare {
  position: string[];
  handsOn: string[];
  monitor: string[];
  doNot: string[];
  move: string[];
}

const watch =
  "Every 15–30 minutes write the time, pulse, breaths per minute, AVPU (alert, voice, pain, unresponsive), skin warmth and colour, and urine colour. Use the Field Vault or paper.";

export const GRID_DOWN: Record<string, GridDownCare> = {
  "severe-bleeding": {
    position: [
      "Lay the casualty flat on a dry surface. Raise the legs about 30 cm if breathing is easy and there is no chest, head, or leg injury that makes this painful.",
      "Keep the airway open. If they vomit or become drowsy, roll them onto their side while someone keeps pressure on the wound.",
      "Cover the body, including the head, with dry layers. Trauma casualties become hypothermic even indoors, and cold blood clots poorly.",
    ],
    handsOn: [
      "Press hard on the exact bleeding point with a dressing or clean cloth. If blood soaks through, add more on top and keep pressing for at least 10 minutes.",
      "Pack a deep limb, groin, or armpit wound: push gauze or clean cloth into the cavity down to the bleeding point, then hold firm pressure.",
      "If a limb still pumps blood, apply a tourniquet at least 4 cm wide, 5–8 cm above the wound and not on a joint. Tighten until bleeding stops. Never use wire, cord, or a shoelace.",
      "Write the exact time the tourniquet went on. Do not loosen it if no surgical care is available. A second tourniquet can go just above the first if one fails.",
      "Keep the tourniquet uncovered so the next carer can see it.",
    ],
    monitor: [
      watch,
      "Note dressing soak-through, tourniquet time, and whether the hand or foot beyond a tourniquet is pale and pulseless, which is expected once bleeding has stopped.",
      "Give nothing by mouth if the casualty is drowsy, may need surgery, or has an abdominal wound. If fully alert and bleeding is controlled, small sips of water are reasonable.",
    ],
    doNot: [
      "Do not lift the first dressing to look.",
      "Do not loosen a tourniquet in the field to restore circulation.",
      "Do not pack a chest, abdomen, or head wound the way you pack a limb.",
      "Do not pull out an embedded object.",
    ],
    move: [
      "Stabilise in place until bleeding is controlled and the casualty is warm.",
      "Move only for fire, flood, or collapse. Carry on a blanket or pole stretcher with the wound accessible and the tourniquet visible.",
    ],
  },
  "wound-infection": {
    position: [
      "Sit or lie the person comfortably with the wound raised if that eases throbbing.",
      "If fever and confusion appear, treat as possible sepsis: lie them down, keep the airway clear, and keep them warm.",
    ],
    handsOn: [
      "Wash your hands. Irrigate with boiled, cooled clean water until grit is gone. Field saline is 1 level teaspoon of salt in 1 litre of boiled, cooled water.",
      "Remove visible dirt with clean tweezers. Do not dig blindly into a deep puncture.",
      "Leave a dirty, deep, or bite wound open. Cover with a clean moist dressing. Raw honey can go on a clean shallow wound if you have it; it is not a substitute for cleaning.",
      "Change the dressing when it is wet or dirty. Look for spreading redness, pus, red streaks, or fever.",
      "If a broad-spectrum antibiotic that was prescribed for this person is on hand, follow that prescription and finish the course. Do not invent a dose or share leftover antibiotics.",
    ],
    monitor: [
      watch,
      "Draw a line around the edge of redness with the time. Recheck twice a day. Redness that crosses the line, red streaks, or fever means the infection is spreading.",
      "If the person can drink, use oral rehydration in small sips when fever or poor intake is present.",
    ],
    doNot: [
      "Do not close a dirty wound tightly with tape or stitches in the field.",
      "Do not pour neat bleach, alcohol, or undiluted antiseptic into a deep wound.",
      "Do not ignore red streaks or a fever.",
    ],
    move: [
      "A simple wound can walk if the person is otherwise well.",
      "Evacuate urgently if there are red streaks, fever, confusion, or a wound over a joint, hand, or face that is worsening.",
    ],
  },
  "burns-scalds": {
    position: [
      "Get the person away from heat, then sit them if they are burned on the face or are struggling to breathe.",
      "Keep the rest of the body warm with dry blankets. Cooling the burn must not chill the whole person.",
      "If they are drowsy from smoke or collapse, open the airway and use the recovery position if breathing is normal.",
    ],
    handsOn: [
      "Cool the burn under clean cool running or poured water for 20 minutes. Start even if a few minutes have already passed.",
      "Remove rings, watches, and loose clothing before swelling. Leave anything stuck to the skin.",
      "Cover loosely with clean cling film or a clean non-fluffy cloth. Do not wrap tightly around a limb.",
      "If the person is fully conscious, give oral rehydration in small sips. Large burns leak fluid and cause shock.",
      "Watch the voice and breathing after a fire. Hoarseness or soot can mean the airway will swell later.",
    ],
    monitor: [
      watch,
      "Note the time cooling started, the size of the burn, and whether fingers beyond a wrapped burn stay warm and pink.",
      "Check urine: dark or scant urine after a large burn means they need more oral rehydration if they can swallow.",
    ],
    doNot: [
      "Do not use ice, butter, toothpaste, or adhesive dressings.",
      "Do not burst blisters.",
      "Do not pull off clothing stuck to the skin.",
      "Do not cool a large burn for so long that the casualty starts shivering uncontrollably.",
    ],
    move: [
      "Keep a large, facial, or airway burn still and warm after cooling and covering.",
      "Move on a stretcher if walking would burst blisters or the person is shocked. Keep the burn covered and the airway watched.",
    ],
  },
  fracture: {
    position: [
      "Keep the person still in the position found. Support the injured part so it cannot swing.",
      "If they are shocked after a thigh or pelvic injury, lay them flat, keep them warm, and do not raise the legs if that moves the fracture.",
    ],
    handsOn: [
      "Check fingers or toes for colour, warmth, movement, and feeling before and after any splint.",
      "Pad and splint the joint above and the joint below, using boards, folded magazines, or a neighbouring limb. Recheck circulation after every wrap.",
      "Support an arm in a sling. For a leg, tie the injured leg to the uninjured leg with padding between the knees and ankles if no splint material exists.",
      "Cover an open fracture with a clean dressing. Press around protruding bone, not on it. Do not push bone back in.",
      "A thigh can hide a large internal bleed. Keep the person warm and still.",
    ],
    monitor: [
      watch,
      "Recheck the hand or foot every 30 minutes: colour, warmth, feeling, and movement. Loosen a splint that makes them pale, cold, or numb.",
      "Nil by mouth if the fracture is severe or the person may need a procedure. Small water sips only if fully alert and evacuation is delayed for many hours.",
    ],
    doNot: [
      "Do not straighten a deformed limb unless the hand or foot has lost circulation and help cannot come; even then, one gentle realignment along the limb's line is the limit.",
      "Do not massage the injury.",
      "Do not let the person walk on a suspected leg fracture.",
    ],
    move: [
      "Splint before moving whenever you can.",
      "Use a blanket or pole stretcher for a leg, pelvis, or thigh injury. Keep the splint on and recheck circulation after every lift.",
    ],
  },
  sprain: {
    position: [
      "Sit or lie the person with the joint supported and raised.",
      "If they cannot take weight or the joint looks deformed, treat it as a fracture and keep them still.",
    ],
    handsOn: [
      "Rest the joint. Cool with a cold pack wrapped in cloth for up to 20 minutes. Never put ice on bare skin.",
      "Apply a firm, comfortable bandage from below the joint upward. Toes or fingers must stay pink and able to move.",
      "Raise the limb above heart level when resting.",
      "If walking is impossible, bone is very tender, or the joint looks out of shape, splint and do not force movement.",
    ],
    monitor: [
      "Check swelling, colour, and feeling morning and evening for 72 hours.",
      "If pain, swelling, or inability to use the joint is worse the next day, change to fracture care.",
    ],
    doNot: [
      "Do not apply ice directly to skin.",
      "Do not force a painful joint through a full range of movement.",
      "Do not assume it is only a sprain if the person cannot take four steps.",
    ],
    move: [
      "A mild sprain can walk with support once swelling is controlled.",
      "Carry anyone who cannot take weight. Do not let them hop on the injured leg.",
    ],
  },
  "head-injury": {
    position: [
      "If the person is alert, let them rest with the head and shoulders raised about 30 degrees.",
      "If they are drowsy but breathing normally, use the recovery position unless a spinal injury is possible; then keep the head and neck still and roll them as a unit if they vomit.",
      "Keep them warm. A head injury plus cold is more dangerous than either alone.",
    ],
    handsOn: [
      "Stay with them. A person can seem better and then deteriorate.",
      "A cold pack wrapped in cloth can ease a bump if they are fully alert.",
      "Control scalp bleeding with pressure around the wound, not on a dent or suspected skull fracture.",
      "Paracetamol is the pain relief to use if they can swallow. Do not give aspirin or ibuprofen after a head injury.",
      "Wake them gently every hour for the first few hours if they fall asleep, and check they still know where they are.",
    ],
    monitor: [
      watch,
      "Log headache severity, vomiting, pupil size if you can see it, and any seizure. Repeated vomiting, a worsening headache, confusion, or one pupil larger than the other is a serious change.",
      "Nil by mouth while they are drowsy or vomiting. If fully alert and not vomiting, small water sips are reasonable.",
    ],
    doNot: [
      "Do not leave them alone to sleep off a significant head injury.",
      "Do not give aspirin or ibuprofen.",
      "Do not shake a drowsy casualty.",
      "Do not ignore a head injury because the bruise looks small.",
    ],
    move: [
      "Keep them resting and watched if they are alert and stable.",
      "If you must move a drowsy casualty, keep the head and neck in line and carry them on a stretcher. Recheck breathing after every move.",
    ],
  },
  "spinal-injury": {
    position: [
      "Hold the head in the position found, hands over the ears, unless the airway is blocked.",
      "Keep the person flat, warm, and still. Do not sit them up to drink.",
      "Airway comes first. If they are unconscious and breathing, a jaw thrust is safer than a head tilt when the spine may be injured.",
    ],
    handsOn: [
      "Tell everyone not to twist the neck or back.",
      "If the airway is blocked, open it. A blocked airway kills faster than a spinal injury.",
      "If they vomit, log-roll them as a unit: one person holds the head, others roll the shoulders, hips, and legs together, then clear the mouth.",
      "Pad the gaps under the neck and knees only if that keeps the spine in a neutral line without forcing it.",
      "Remove a helmet only if the airway cannot otherwise be managed, and only with two people.",
    ],
    monitor: [
      watch,
      "Every 30 minutes ask whether they can feel and move fingers and toes, without asking them to sit up.",
      "Nil by mouth. Watch breathing closely; a high spinal injury can weaken the chest.",
    ],
    doNot: [
      "Do not sit the person up or twist the neck to test it.",
      "Do not remove a helmet unless the airway cannot be managed.",
      "Do not leave an unconscious casualty face up if they vomit.",
    ],
    move: [
      "Stabilise in place if the scene is safe. Unnecessary movement is the main avoidable harm.",
      "If fire or flood forces a move, log-roll onto a firm board or door, pad the body, and carry with the head held in line.",
    ],
  },
  "eye-injury": {
    position: [
      "Sit the person with the head tipped so rinse water runs away from the uninjured eye.",
      "For a blow or penetrating injury, sit them upright and keep them still. Do not lie them face down.",
    ],
    handsOn: [
      "Chemical splash: hold the lids open and flush with clean water for at least 20 minutes. Start immediately. Plain clean water is the treatment.",
      "Loose grit: rinse gently. Do not rub.",
      "Cover an injured eye with a clean pad or a cup that does not press on the eyeball. Covering both eyes can reduce movement of the injured eye.",
      "If an object is stuck in the eyeball, leave it and shield around it.",
      "Keep both eyes rested. Do not give the person a task that needs vision.",
    ],
    monitor: [
      "Note vision: can they count fingers, see light, or see nothing? Recheck every hour.",
      "After a chemical flush, continue to watch for increasing pain, clouding, or vision loss over 24 hours.",
    ],
    doNot: [
      "Do not rub the eye.",
      "Do not try to pull out an object stuck in the eyeball.",
      "Do not delay flushing a chemical injury while you search for eyewash.",
      "Do not put ointment in an eye that may be cut open.",
    ],
    move: [
      "Walk an eye casualty who can see well enough to move safely, with someone guiding them.",
      "Keep a penetrating injury still and shielded during any carry.",
    ],
  },
  "knocked-out-tooth": {
    position: [
      "Sit the person leaning forward so blood and saliva drain out, not down the throat.",
      "If there was a heavy blow, also check for head injury and keep the neck still if the jaw or neck is painful.",
    ],
    handsOn: [
      "Find the tooth. Hold it by the crown, never the root. Do not scrub the root.",
      "If it is dirty, rinse briefly in milk or saline. Do not use tap water for a long soak.",
      "If the person is alert, an adult tooth can be put back in the socket and held with a bite on clean cloth. Do not reinsert a baby tooth.",
      "If it cannot be reinserted, store it in milk, or in the person's own saliva if milk is unavailable.",
      "Bite on a clean pad to control socket bleeding for 10–20 minutes without chewing.",
    ],
    monitor: [
      "Check bleeding, swelling, and whether the jaw opens and closes evenly over the next day.",
      "A tooth out of the mouth for more than about an hour is much less likely to survive, but still keep it moist and with the person.",
    ],
    doNot: [
      "Do not handle or scrape the root.",
      "Do not store the tooth dry or in tap water for a long time.",
      "Do not reinsert a baby tooth.",
    ],
    move: [
      "The person can usually walk if there is no jaw fracture or head injury.",
      "Keep the tooth with them, moist, during any journey.",
    ],
  },
  nosebleed: {
    position: [
      "Sit the person leaning forward. Head back sends blood into the throat and stomach.",
      "If they feel faint, lie them on their side, still tipped slightly forward if you can.",
    ],
    handsOn: [
      "Pinch the soft part of the nose, not the bony bridge, for 10–15 minutes without releasing to look.",
      "Ask them to spit blood out rather than swallow it.",
      "A cold pack on the bridge can help. If bleeding restarts, pinch again for another 10 minutes.",
      "If bleeding follows a head injury, also use head-injury care and watch alertness.",
      "If the person takes blood thinners and bleeding is heavy, keep pinching and treat for shock if they become pale or faint.",
    ],
    monitor: [
      "Time each pinch. Bleeding beyond 30 minutes, repeated restarts, or faintness needs continued pressure and shock care.",
      "Watch for swallowed blood causing vomiting.",
    ],
    doNot: [
      "Do not tilt the head back.",
      "Do not pack the nose with tissue and leave it unchecked.",
      "Do not blow the nose for several hours afterwards.",
    ],
    move: [
      "Keep them sitting forward while bleeding is active.",
      "Move only when bleeding has stopped and they are not faint.",
    ],
  },
  "chest-injury": {
    position: [
      "Help the person sit semi-upright in the position that makes breathing easiest, often leaning slightly toward the injured side.",
      "Do not lay a breathless casualty flat.",
      "Keep them warm and loosen tight clothing.",
    ],
    handsOn: [
      "Cover an open chest wound that sucks or bubbles with a dressing taped on three sides, so air can escape and cannot freely enter.",
      "If breathing suddenly worsens after a sealed dressing, lift one edge to let trapped air out, then reseal three sides.",
      "Support the painful side with a hand or pad. Do not bind the chest tightly.",
      "Leave an embedded object in place and pad around it.",
      "If they become unresponsive and stop breathing normally, start CPR.",
    ],
    monitor: [
      watch,
      "Count breaths every 15 minutes. Worsening breathlessness, blueness, or a chest that moves unevenly is a serious change.",
      "Nil by mouth.",
    ],
    doNot: [
      "Do not strap the chest so tightly that breathing is restricted.",
      "Do not remove an embedded object.",
      "Do not give food or drink.",
      "Do not seal all four sides of a sucking chest wound.",
    ],
    move: [
      "Keep them semi-upright if breathing allows.",
      "Carry on a stretcher with the chest free to expand. Recheck the three-sided seal after every move.",
    ],
  },
  cpr: {
    position: [
      "Lay the casualty flat on their back on a firm surface.",
      "Open the airway with a head-tilt chin-lift. If spinal injury is likely, use a jaw thrust, but do not leave the airway closed.",
      "If they start breathing normally, roll them into the recovery position and keep them warm.",
    ],
    handsOn: [
      "If there is no response and no normal breathing, start compressions in the centre of the chest: 5–6 cm deep, 100–120 per minute, letting the chest recoil. Occasional gasps are not breathing.",
      "If you are trained and willing, give 30 compressions and 2 breaths. If not, continue hands-only compressions.",
      "Use an AED if one is available. Follow the voice prompts and restart compressions immediately after any shock.",
      "Swap rescuers every 2 minutes if more than one person can help. Continue while there is a chance the cause can reverse, including drowning, lightning, and hypothermia.",
      "If you are alone, exhausted, and there is still no sign of life after prolonged efforts and no help can come, stopping is a human limit. Stay with the person. Do not start CPR if injuries are obviously incompatible with life.",
    ],
    monitor: [
      "Pause compressions for no more than a few seconds to look for signs of life.",
      "If breathing returns, log pulse, breaths, and AVPU every 15 minutes and keep the airway open.",
    ],
    doNot: [
      "Do not delay compressions to hunt for a pulse unless you are trained and can do it in under 10 seconds.",
      "Do not stop because of occasional gasps.",
      "Do not leave the person if someone else can continue compressions.",
    ],
    move: [
      "Do CPR where the person lies unless the place is immediately dangerous.",
      "Move only if you can keep compressions going or the scene will kill the rescuer. Restart compressions the moment the casualty is on a firm surface.",
    ],
  },
  choking: {
    position: [
      "Stand behind a conscious choking casualty and lean them forward for back blows.",
      "If they become unconscious, lower them to the ground on their back and start CPR.",
      "After the blockage clears, sit them up if they are breathing and watch for a returning obstruction.",
    ],
    handsOn: [
      "If they can cough or speak, encourage coughing and stay with them.",
      "If they cannot cough, speak, or breathe, give up to 5 sharp back blows between the shoulder blades.",
      "If that fails, give up to 5 abdominal thrusts: fist above the navel, pull inward and upward. Use chest thrusts if the casualty is pregnant or too large to encircle.",
      "Alternate 5 back blows and 5 thrusts until the object clears or they collapse.",
      "Infant: 5 back blows face down along your forearm, then 5 chest thrusts with two fingers. Never abdominal thrusts on an infant.",
      "If they become unconscious, start CPR. Look in the mouth before breaths and remove an object only if you can see it and pick it out.",
    ],
    monitor: [
      "After a severe choke, watch breathing, voice, and cough for several hours. Abdominal thrusts can injure internal organs.",
      "If they later develop belly pain, vomiting, or breathing difficulty, treat that as a new emergency.",
    ],
    doNot: [
      "Do not slap the back of someone who is still coughing strongly.",
      "Do not do blind finger sweeps.",
      "Do not use abdominal thrusts on a baby.",
    ],
    move: [
      "Treat choking where you find the person.",
      "After a severe episode, keep them watched. Move only if breathing is stable.",
    ],
  },
  "unconscious-breathing": {
    position: [
      "Open the airway with a head-tilt chin-lift unless a spinal injury is likely.",
      "If breathing is normal, place them in the recovery position so the tongue and vomit drain.",
      "If spinal injury is likely, keep the head in line and roll them as a unit only to clear the airway or if they vomit.",
      "Keep them warm and off cold ground.",
    ],
    handsOn: [
      "Check breathing for up to 10 seconds. Snoring or gurgling means the airway is partly blocked; open it again.",
      "Look in the mouth and remove an obvious loose object. Do not blind-sweep.",
      "Loosen tight clothing. Give nothing by mouth.",
      "If breathing stops or becomes only occasional gasps, start CPR.",
      "Stay with them. An unconscious person can lose the airway without warning.",
    ],
    monitor: [
      watch,
      "Recheck breathing every few minutes. If you must turn them, turn to the other side about every 30 minutes if the spine is not injured.",
    ],
    doNot: [
      "Do not give food or drink.",
      "Do not leave them alone.",
      "Do not assume snoring means they are fine.",
    ],
    move: [
      "Keep them in the recovery position if the scene is safe.",
      "Carry on a stretcher on their side if you must move them, with one person watching the airway.",
    ],
  },
  anaphylaxis: {
    position: [
      "If breathing is the main problem, sit them upright.",
      "If they are dizzy, faint, or shocked, lie them flat and raise the legs about 30 cm. Never stand them up suddenly.",
      "If they are unconscious and breathing, use the recovery position. If breathing stops, start CPR.",
    ],
    handsOn: [
      "Use their adrenaline auto-injector (EpiPen, Jext, or Emerade) in the outer thigh if they have one. Follow the device instructions.",
      "If there is no improvement after 5 minutes and a second injector is available, give it.",
      "If no injector exists: keep the airway open, keep them in the position above, and watch continuously.",
      "An oral antihistamine is only for a fully conscious person who can swallow safely. It does not replace adrenaline for breathing difficulty or collapse.",
      "If they are wheezing and have their reliever inhaler, help them use it.",
      "Watch for a second reaction for 12–24 hours, even if they seem to recover.",
    ],
    monitor: [
      watch,
      "Log the time of the sting or food, the time of any adrenaline, and whether voice, breathing, and alertness improve.",
      "Nil by mouth if they are drowsy or struggling to breathe. If fully alert, small water sips only.",
    ],
    doNot: [
      "Do not stand the person up.",
      "Do not wait to see if a severe reaction settles on its own.",
      "Do not treat breathing difficulty or collapse with antihistamine alone.",
      "Do not leave them alone after they improve.",
    ],
    move: [
      "Keep them in the safe position and watched for at least several hours.",
      "Carry them lying down or sitting up according to breathing. Do not walk a person who has collapsed.",
    ],
  },
  "heart-attack": {
    position: [
      "Help the person rest completely, sitting semi-upright or in a W-position: on the floor, back supported, knees bent. This eases the work of the heart.",
      "Loosen tight clothing. Keep them warm and calm. Do not let them walk or climb stairs.",
      "If they become unresponsive and stop breathing normally, lay them flat and start CPR.",
    ],
    handsOn: [
      "Stay with them. Keep talking calmly. Panic increases the heart's workload.",
      "If they have their own angina spray or tablets, help them use it as prescribed.",
      "If they are conscious, can chew, are not allergic to aspirin, and you do not suspect a stroke or active bleeding, they may chew one 300 mg aspirin tablet.",
      "Do not give aspirin to a child.",
      "Be ready for CPR. A heart attack can become a cardiac arrest within minutes.",
    ],
    monitor: [
      watch,
      "Log the time the pain started, where it spreads, and any fainting. Note whether aspirin or their own angina medicine was taken, and the time.",
      "Nil by mouth except the aspirin and their prescribed angina medicine. No food.",
    ],
    doNot: [
      "Do not leave them to walk or drive.",
      "Do not give aspirin if they are allergic, may be having a stroke, or are bleeding.",
      "Do not ignore pain that comes and goes.",
      "Do not give food or a large drink.",
    ],
    move: [
      "Keep them resting in place if the scene is safe. Walking can trigger collapse.",
      "If you must move them, carry them sitting or semi-reclined on a stretcher. Do not let them walk to the stretcher.",
    ],
  },
  stroke: {
    position: [
      "If they are alert, rest them with the head and shoulders raised about 30 degrees.",
      "If they are drowsy or cannot protect the airway, use the recovery position, ideally on the affected side if that keeps the airway clear.",
      "Keep them warm and nil by mouth.",
    ],
    handsOn: [
      "Note the time symptoms started, or the last time they were known to be well. This time matters if care later becomes possible.",
      "Check FAST: face drooping, arm weakness, speech difficulty.",
      "Protect the airway. Do not put food, drink, or tablets in the mouth. Swallowing may be unsafe, and aspirin can worsen a brain bleed.",
      "Stay with them. Reassure them even if speech is muddled.",
      "If they become unresponsive and stop breathing normally, start CPR.",
    ],
    monitor: [
      watch,
      "Every 30 minutes recheck face, arm, speech, swallowing, and AVPU. Log any seizure.",
      "If care lasts many hours, turn a bedbound casualty every 2 hours, keeping the head supported.",
    ],
    doNot: [
      "Do not give aspirin, food, or drink.",
      "Do not wait to see if symptoms clear.",
      "Do not let the person walk or drive.",
      "Do not leave them alone.",
    ],
    move: [
      "Keep them resting with the airway protected.",
      "Carry on a stretcher with the head supported. Do not sit a drowsy stroke casualty bolt upright for a long carry.",
    ],
  },
  seizure: {
    position: [
      "During the seizure, leave them where they are if the place is safe. Cushion the head. Move hard or hot objects away.",
      "When jerking stops, open the airway. If breathing is normal, place them in the recovery position.",
      "If breathing stops, start CPR.",
    ],
    handsOn: [
      "Time the seizure from the start.",
      "Do not restrain them and do not put anything in the mouth.",
      "Loosen clothing around the neck. Stay until they are fully recovered.",
      "A seizure lasting more than 5 minutes, repeated seizures, a first seizure, injury, or breathing trouble is an emergency even if phones are dead. Keep the airway open and be ready for CPR.",
      "If they have prescribed rescue medicine and a carer is trained to give it, follow that person's plan. Do not invent a dose.",
    ],
    monitor: [
      watch,
      "Log start time, length, injuries, and how long confusion lasts afterwards.",
      "Nil by mouth until they are fully alert.",
    ],
    doNot: [
      "Do not put anything in the mouth.",
      "Do not restrain the person.",
      "Do not give food or drink until they are fully alert.",
    ],
    move: [
      "Do not move them during the seizure unless they are in danger.",
      "After recovery, let them rest. Carry them if they cannot walk safely.",
    ],
  },
  "asthma-attack": {
    position: [
      "Sit them upright in a tripod position: leaning forward, hands on knees or a table.",
      "Never lie them down. Keep the air around them free of smoke, dust, and cold damp draughts.",
    ],
    handsOn: [
      "Stay calm and speak slowly. Panic worsens bronchospasm.",
      "Encourage slow pursed-lip breathing: in through the nose, out through pursed lips.",
      "If they have a reliever inhaler, usually blue, help them take it one puff at a time. A spacer helps. If there is no improvement, further puffs may be taken as their personal plan allows, often up to 10, while you keep watching.",
      "Warm moist air can ease breathing if it does not delay the inhaler.",
      "If no inhaler exists and they are fully conscious, strong black coffee or tea is a weak last-resort bronchodilator only. It is not a treatment for a severe attack.",
      "If they become exhausted, cannot speak, turn blue, or stop breathing normally, start CPR.",
    ],
    monitor: [
      watch,
      "Count breaths and note whether they can speak full sentences. A silent chest is a danger sign, not an improvement.",
    ],
    doNot: [
      "Do not lie them down.",
      "Do not leave them alone.",
      "Do not rely on coffee if an inhaler is available.",
      "Do not assume a quieter chest means they are better.",
    ],
    move: [
      "Keep them sitting upright.",
      "Carry them sitting up. Do not make them walk during a severe attack.",
    ],
  },
  hypoglycaemia: {
    position: [
      "If they are conscious, sit them somewhere safe.",
      "If they are unconscious and breathing, use the recovery position. Never pour liquid down an unconscious throat.",
      "If breathing stops, start CPR.",
    ],
    handsOn: [
      "If they can swallow, give fast sugar: glucose tablets, a sugary drink, honey, jam, or sugar in water.",
      "If they are drowsy but still able to swallow, rub honey or glucose gel inside the cheek. Do not force a drink.",
      "Recheck after 10–15 minutes. If they improve, give a starchy snack such as bread or biscuits.",
      "If they do not improve, repeat the fast sugar once more if they can still swallow, and keep watching.",
      "Stay with them. Confusion can return.",
    ],
    monitor: [
      watch,
      "Log what sugar was given and whether they became alert. A hypo can recur, especially overnight.",
    ],
    doNot: [
      "Do not give food or drink to someone who cannot swallow safely.",
      "Do not leave them alone after a hypo.",
      "Do not assume confusion is drunkenness.",
    ],
    move: [
      "Do not move them until they are alert and have eaten.",
      "If they remain unconscious, carry them in the recovery position and keep checking breathing.",
    ],
  },
  shock: {
    position: [
      "Lay the person flat and raise the legs about 30 cm if injuries allow and breathing is easy.",
      "If they have chest pain or trouble breathing, keep them semi-upright instead.",
      "If they vomit or become unconscious but are breathing, use the recovery position.",
      "Keep them warm with dry layers and insulation from the ground.",
    ],
    handsOn: [
      "Treat the cause you can see: stop severe bleeding, cool a burn after covering, or help anaphylaxis positioning.",
      "Keep them still and calm. Loosen tight clothing.",
      "Give nothing by mouth if they are drowsy, vomiting, or have abdominal or chest injury.",
      "If they are fully alert, not vomiting, and the cause is fluid loss such as diarrhoea, oral rehydration in small sips is appropriate. Traumatic shock is not treated by making them drink.",
      "Be ready for CPR if breathing stops.",
    ],
    monitor: [
      watch,
      "Pale, cold, clammy skin, a fast weak pulse, rapid breathing, thirst, and confusion mean shock is worsening.",
      "Check capillary refill: press a fingernail for 5 seconds. Colour should return within 2 seconds.",
    ],
    doNot: [
      "Do not sit a shocked casualty in a chair and leave them.",
      "Do not give alcohol.",
      "Do not ignore shock because the wound looks small.",
      "Do not raise the legs if that worsens breathing or moves a spinal or leg injury.",
    ],
    move: [
      "Stabilise and warm them before moving.",
      "Carry flat on a stretcher, legs raised if that position was helping, and recheck breathing after the lift.",
    ],
  },
  hypothermia: {
    position: [
      "Get them out of wind, water, and wet ground. Handle a severe casualty gently; a cold heart is irritable.",
      "Keep a severe casualty horizontal. Do not make them walk or stand suddenly.",
      "If they are unconscious and breathing, protect the airway and use the recovery position if the spine is not injured.",
    ],
    handsOn: [
      "Replace wet clothing with dry insulation, including a hat. Insulate from the ground.",
      "Wrap in a sleeping bag or vapour barrier. Put warm bottles or heat packs at the armpits, groin, and chest, with cloth between heat and skin.",
      "If fully alert and able to swallow, give warm sweet drinks and food. No alcohol.",
      "If confused, drowsy, or no longer shivering, treat as severe: keep horizontal, give nothing by mouth, and warm the trunk first.",
      "If not breathing normally, start CPR and continue longer than usual. A cold casualty may recover after prolonged resuscitation.",
    ],
    monitor: [
      watch,
      "Log shivering, alertness, and whether they can swallow. Shivering that stops while they remain cold is a danger sign.",
      "Recheck warmth of the trunk, not just the hands.",
    ],
    doNot: [
      "Do not rub the limbs or put a severely cold person in a hot bath.",
      "Do not give alcohol.",
      "Do not assume a cold person is drunk.",
      "Do not declare death until the casualty is warm and still unresponsive, unless injuries are obviously incompatible with life.",
    ],
    move: [
      "Shelter, dry, and insulate before a long carry.",
      "Carry a severe casualty horizontally and gently. Keep the insulation on during the move.",
    ],
  },
  frostbite: {
    position: [
      "Get the person into shelter, out of wind.",
      "Keep the frozen part still and protected. Do not walk on thawed feet if you can avoid it.",
    ],
    handsOn: [
      "Remove wet gloves, socks, and jewellery if they are not stuck.",
      "Rewarm only if the tissue will not freeze again. Use body heat or warm, not hot, water. Stop when the tissue is soft and colour returns.",
      "Cover loosely with dry dressings. Separate fingers or toes with padding.",
      "Treat hypothermia first if the person is cold through. A frozen finger matters less than a cold core.",
      "Give warm drinks only if they are fully alert.",
    ],
    monitor: [
      "Check colour, blisters, and feeling twice a day. Do not burst blisters.",
      "Watch for refreezing, infection, and hypothermia.",
    ],
    doNot: [
      "Do not rub snow on frostbite.",
      "Do not burst blisters.",
      "Do not thaw tissue if it may freeze again on the walk out.",
      "Do not use fierce direct heat on numb skin.",
    ],
    move: [
      "If you must walk out before safe rewarming, keep the part frozen, padded, and dry rather than thawing it.",
      "Carry the person if feet are frostbitten and thawing has started.",
    ],
  },
  "heat-illness": {
    position: [
      "Move to shade or the coolest available place. Lie them down.",
      "If they are faint but alert, raise the legs. If they are confused, keep the airway clear and be ready to roll them if they vomit.",
      "Strip excess clothing.",
    ],
    handsOn: [
      "Heat exhaustion: rest, cool the skin with water and fanning, and give oral rehydration if they are alert.",
      "Heatstroke is confusion, collapse, seizure, or hot skin with altered thinking. Cool aggressively: drench and fan, or immerse in cool water if that is safe. Ice packs to neck, armpits, and groin help.",
      "If confused or vomiting, give nothing by mouth.",
      "Stop immersion cooling once thinking improves and the skin is no longer burning hot, so you do not overshoot into hypothermia.",
      "Heat exhaustion that does not improve within about 30 minutes, or any change in mental status, is treated as heatstroke.",
    ],
    monitor: [
      watch,
      "Log mental status, skin temperature by touch, and whether sweating continues. Confusion is the key danger sign.",
      "After cooling, watch for a return of confusion over the next day.",
    ],
    doNot: [
      "Do not give drinks to someone who is confused or unconscious.",
      "Do not leave a heat casualty alone.",
      "Do not delay cooling while you search for a thermometer.",
    ],
    move: [
      "Cool first, then move.",
      "Carry a confused casualty in the shade if you can. Keep cooling during a short move.",
    ],
  },
  "dehydration-diarrhoea": {
    position: [
      "Sit them up for sips. If drowsy, use the recovery position so vomit drains.",
      "Keep them warm. Fluid loss plus cold worsens shock.",
    ],
    handsOn: [
      "Give oral rehydration solution in small frequent sips: 1 litre clean water, 6 level teaspoons sugar, and ½ level teaspoon salt. A packet is better if you have one.",
      "Keep giving fluid even while diarrhoea continues. After each loose stool, give another cup if they can keep it down.",
      "If they vomit, wait 10 minutes and restart with teaspoon sips.",
      "Continue plain food when they can eat. Do not starve a child who will eat.",
      "Wash hands and keep drinking water separate from waste.",
    ],
    monitor: [
      watch,
      "Log stool and vomit counts, and urine: dark urine or no urine for many hours means dehydration is worsening.",
      "In a baby, count wet nappies. A floppy baby or a casualty who is confused needs urgent evacuation as soon as any help is possible.",
    ],
    doNot: [
      "Do not use sugary fizzy drinks as the main rehydration fluid.",
      "Do not give only plain water to a small child with heavy diarrhoea if rehydration salts are available.",
      "Do not use anti-diarrhoea medicine if there is blood or high fever.",
    ],
    move: [
      "Keep them resting and sipping if they are improving.",
      "Evacuate a confused, collapsed, or persistently vomiting casualty. Carry them on their side if drowsy.",
    ],
  },
  sepsis: {
    position: [
      "Lie them down and keep them warm. Raise the legs if they are shocked and breathing allows.",
      "If drowsy and breathing, use the recovery position.",
      "If breathing stops, start CPR.",
    ],
    handsOn: [
      "Look for the source: wound, bite, urine infection, chest infection, or childbirth. Irrigate a wound with boiled, cooled clean water, or field saline of 1 level teaspoon of salt in 1 litre of that water. Remove visible dirt. Cover with raw honey if you have it, or a clean moist dressing. Do not delay whole-body care to perfect a dressing.",
      "If fully conscious, push oral rehydration in small frequent sips: 1 litre clean water, 6 level teaspoons sugar, and ½ level teaspoon salt. Aim for regular sips through the hour, not one large drink.",
      "Paracetamol or ibuprofen can ease fever and pain if the person can take it and the packet advice is followed. Do not give aspirin to anyone under 16.",
      "If a prescribed antibiotic for this person is on hand, follow that prescription and finish the course. Do not invent a dose.",
      "Sepsis can kill within hours. Keep trying to reach help by any means that still works: radio, a neighbour, or walking to find a signal.",
    ],
    monitor: [
      "Every 30 minutes log pulse, breaths, AVPU, skin mottling, temperature by touch, and urine output.",
      "Danger signs: new confusion, fast breathing, mottled or bluish skin, a non-fading rash, and little or no urine.",
    ],
    doNot: [
      "Do not wait overnight to see if a rapidly worsening infection settles.",
      "Do not give leftover antibiotics as a guessed substitute for care.",
      "Do not assume confusion is just feverish tiredness.",
    ],
    move: [
      "Keep them warm and still while you arrange any possible evacuation.",
      "Carry them. Do not let a septic casualty walk a long distance.",
    ],
  },
  meningitis: {
    position: [
      "Keep them in a quiet, dim place. If drowsy and breathing, use the recovery position.",
      "If they have a seizure, protect the head and do not restrain them.",
      "Keep them warm without overheating a high fever.",
    ],
    handsOn: [
      "Note the time symptoms started. Do the glass test on any rash: a rash that does not fade under pressure is an emergency. Do not wait for a rash.",
      "Keep the airway clear. Give nothing by mouth if they are drowsy or vomiting.",
      "If fully alert, small sips of water or oral rehydration are reasonable.",
      "Paracetamol may ease pain if they can swallow and the packet advice is followed. Do not give aspirin to a child.",
      "If breathing stops, start CPR. Meningitis and septicaemia can worsen over hours.",
    ],
    monitor: [
      watch,
      "Every 30 minutes check alertness, neck stiffness, rash, breathing, and urine.",
      "A person who becomes hard to wake needs continuous airway watch.",
    ],
    doNot: [
      "Do not wait for every classic sign. Not everyone has a rash.",
      "Do not give aspirin to a child.",
      "Do not delay care to search for a thermometer.",
    ],
    move: [
      "Keep them quiet and watched.",
      "Carry them if evacuation becomes possible. Recheck breathing during the move.",
    ],
  },
  "carbon-monoxide": {
    position: [
      "Get everyone into fresh air immediately. Do not stay inside to treat them.",
      "Sit a conscious casualty upright in fresh air. If unconscious and breathing, use the recovery position in fresh air.",
      "If not breathing normally, start CPR in fresh air.",
    ],
    handsOn: [
      "Turn off the appliance only if you can do so without staying in the fumes.",
      "Move generators, barbecues, and camping stoves outside. Never run them in a tent, garage, or closed room.",
      "Keep the casualty warm and resting in fresh air. Symptoms can continue after they leave the building.",
      "Anyone who was unconscious, confused, pregnant, or a child needs prolonged watching even if they seem better.",
      "Do not re-enter to fetch belongings.",
    ],
    monitor: [
      watch,
      "Headache, confusion, and nausea can return. Watch for 24 hours.",
      "If several people in one room are ill, treat the room as contaminated until it is aired and the fuel source is off.",
    ],
    doNot: [
      "Do not use a barbecue, camping stove, or generator indoors or in a tent.",
      "Do not treat this as ordinary flu when several people in one room are ill.",
      "Do not re-enter a suspect building.",
    ],
    move: [
      "Move people out first. Treatment starts in fresh air.",
      "Carry anyone who cannot walk out. Do not send a confused person back inside.",
    ],
  },
  "tick-lyme": {
    position: [
      "Sit the person in good light so you can see the tick.",
      "If later illness includes facial weakness, severe headache, or collapse, use the relevant emergency position and watch the airway.",
    ],
    handsOn: [
      "Remove the tick with fine tweezers or a tick tool. Grasp close to the skin and pull steadily upward. Do not twist wildly or crush the body.",
      "Clean the bite. Keep the date. Check the rest of the body, including scalp, groin, and armpits.",
      "Watch for an expanding rash, sometimes with a ring, over the next days to weeks. Photograph it if you can.",
      "Fever, headache, fatigue, or facial weakness after a bite needs medical treatment as soon as any clinic or signal exists. Lyme disease is treatable, especially early.",
      "Do not start leftover antibiotics on a guess. If a prescribed course is later obtained, finish it as directed.",
    ],
    monitor: [
      "Check the bite site daily for 30 days.",
      "Log any rash size, fever, joint pain, or facial droop.",
    ],
    doNot: [
      "Do not burn the tick or cover it in petroleum jelly.",
      "Do not squeeze the tick's body.",
      "Do not ignore a spreading rash.",
    ],
    move: [
      "A simple tick bite does not stop walking once the tick is removed.",
      "Evacuate if later illness includes facial weakness, a stiff neck, collapse, or a very unwell fever.",
    ],
  },
  "adder-bite": {
    position: [
      "Move away from the snake. Keep the casualty still and calm, sitting or lying with the bitten limb supported.",
      "Keep the limb at about heart level. Do not raise it high or hang it down for a long time.",
      "If they collapse or have trouble breathing, treat airway and shock. Anaphylaxis is possible.",
    ],
    handsOn: [
      "Keep the person still. Walking spreads venom faster.",
      "Remove rings, watches, and tight clothing before swelling increases.",
      "Immobilise the bitten limb with a padded splint or sling, without a tight tourniquet.",
      "Mark the edge of swelling on the skin and write the time. Recheck and mark again every 30 minutes.",
      "Give nothing by mouth if they are vomiting or drowsy. If fully alert, small water sips are reasonable.",
      "Photograph the snake only from a safe distance. Do not try to catch it.",
    ],
    monitor: [
      watch,
      "Log swelling spread, vomiting, dizziness, breathing, and any bleeding from gums or the bite.",
      "Children and anyone with spreading swelling, vomiting, or collapse need evacuation as soon as any help can be reached.",
    ],
    doNot: [
      "Do not cut, suck, ice, or tourniquet the bite.",
      "Do not try to catch the snake.",
      "Do not let the person walk far.",
      "Do not give aspirin or ibuprofen; they can worsen bleeding. Paracetamol is the safer pain relief if they can swallow.",
    ],
    move: [
      "Carry the casualty. Keep the bitten limb still.",
      "Walk out only if carrying is impossible, and then slowly, with the limb immobilised.",
    ],
  },
  "jellyfish-weever": {
    position: [
      "Get the person out of the water. Sit them down.",
      "If they wheeze, swell in the face, or collapse, use anaphylaxis positioning.",
    ],
    handsOn: [
      "Jellyfish: rinse with seawater, not fresh water. Lift tentacles off with tweezers or a card. Do not rub with sand.",
      "Weever sting: immerse the foot in water as hot as the person can tolerate, often around 40–45°C, for 30–90 minutes. Check the water is not scalding, especially if the foot is numb.",
      "After heat treatment, clean the puncture and cover it. Watch for infection.",
      "Paracetamol can help pain if they can take it safely.",
      "If breathing difficulty, widespread swelling, or collapse develops, treat as anaphylaxis.",
    ],
    monitor: [
      "Watch breathing and swelling for at least an hour after a sting.",
      "Check a weever wound daily for infection.",
    ],
    doNot: [
      "Do not rinse a jellyfish sting first with fresh water.",
      "Do not urinate on a sting.",
      "Do not ignore wheeze or facial swelling.",
      "Do not use scalding water.",
    ],
    move: [
      "A painful sting without allergy can rest on the beach until walking is possible.",
      "Carry anyone with an allergic reaction or a foot too painful to walk on.",
    ],
  },
  "food-poisoning": {
    position: [
      "Sit them up for sips. If drowsy, use the recovery position.",
      "Keep them warm and away from food preparation areas.",
    ],
    handsOn: [
      "Give oral rehydration in small sips. Rest the gut from heavy food, then eat plain food when hungry.",
      "Wash hands carefully after toilet and before handling water.",
      "Keep suspect food. Do not taste it to test it. Discard bulging tins or jars without opening them near the face.",
      "Blood in the stool, high fever, severe pain, or illness in a baby, older person, or pregnancy needs closer watching and evacuation if any help exists.",
      "Double vision, dry mouth, or weakness after preserved food can be botulism. Keep the airway open and treat this as an emergency.",
    ],
    monitor: [
      watch,
      "Log vomiting, diarrhoea, fever, and urine. Several people ill after the same meal should all be watched.",
    ],
    doNot: [
      "Do not eat suspect preserved food to test it.",
      "Do not use anti-diarrhoea medicine if there is blood or high fever.",
      "Do not ignore dehydration.",
    ],
    move: [
      "Most cases rest in place with fluids.",
      "Carry anyone who is confused, collapsed, or showing signs of sepsis or botulism.",
    ],
  },
  "chest-infection": {
    position: [
      "Sit the person upright. Do not lie a breathless person flat.",
      "Keep them warm, and keep smoke and damp cold air away.",
      "If drowsy and breathing, support them semi-upright or on their side so they can breathe.",
    ],
    handsOn: [
      "Encourage slow breathing and rest. Give fluids if they can swallow.",
      "Paracetamol can ease fever if the packet advice is followed.",
      "Help them use their own inhaler if they have one and are wheezing.",
      "If a prescribed antibiotic for this person is on hand, follow that prescription and finish the course. Do not invent a dose.",
      "Blue lips, confusion, severe breathlessness, or coughing blood means continuous watching and CPR if breathing stops.",
    ],
    monitor: [
      watch,
      "Count breaths every 30 minutes. Fast breathing at rest, inability to speak, or new confusion is a serious change.",
    ],
    doNot: [
      "Do not lie a breathless person flat.",
      "Do not share leftover antibiotics without a prescription for that person.",
      "Do not ignore breathlessness at rest.",
    ],
    move: [
      "Keep them upright and warm.",
      "Carry a breathless casualty. Do not make them walk uphill.",
    ],
  },
  poisoning: {
    position: [
      "If fumes are present, move to fresh air before treating.",
      "If unconscious and breathing, use the recovery position. If not breathing normally, start CPR.",
      "If a corrosive burned the mouth, sit them up if conscious.",
    ],
    handsOn: [
      "Do not make them vomit. Do not give salt water or a home antidote.",
      "Keep the container, plant, or a sample of the mushroom if it is safe. Do not taste it.",
      "If a chemical is on the skin, brush off dry powder, then rinse with water if that is safe for the chemical.",
      "If they are fully alert and a poison service cannot be reached, keep them watched and give small water sips only if the mouth is not burned and they are not drowsy.",
      "Unknown mushrooms can cause delayed deadly poisoning. Keep watching for a full day or more even if they seem well at first.",
    ],
    monitor: [
      watch,
      "Log what was taken, the time, vomiting, alertness, and breathing.",
      "A drowsy casualty needs continuous airway watch.",
    ],
    doNot: [
      "Do not make the person vomit.",
      "Do not give salt water or a home antidote.",
      "Do not taste a suspect mushroom or plant.",
    ],
    move: [
      "Keep them watched in a safe place.",
      "Carry an unconscious casualty on their side, with the poison sample if it is safe to take.",
    ],
  },
  drowning: {
    position: [
      "Rescue only if you can do so without becoming a second casualty. Reach or throw from safety.",
      "Once out, open the airway. If breathing is normal, use the recovery position and keep them warm.",
      "If not breathing normally, start CPR. In drowning, 5 rescue breaths first are preferred if you are trained.",
    ],
    handsOn: [
      "Do not delay CPR to drain water from the lungs.",
      "Remove wet clothing and insulate once breathing is managed. Cold UK water causes hypothermia as well as drowning.",
      "Anyone pulled from the water needs watching even if they seem to recover. Breathing can worsen later.",
      "If they were in cold water and look dead, continue CPR longer. Hypothermia can mimic death.",
      "Keep them horizontal if they are cold and collapsed.",
    ],
    monitor: [
      watch,
      "Watch breathing for at least several hours after a rescue. Cough, froth, or increasing breathlessness is a serious change.",
    ],
    doNot: [
      "Do not delay CPR to drain water.",
      "Do not enter surf or a rip current without flotation and a plan.",
      "Do not leave a rescued person alone.",
    ],
    move: [
      "Get them out of the water and onto dry ground before a long carry.",
      "Carry a cold, drowsy casualty insulated and on their side if breathing.",
    ],
  },
  dislocation: {
    position: [
      "Keep the person still. Support the joint in the position found with padding, a sling, or folded clothing.",
      "Sit them if that is comfortable and the joint can stay supported.",
    ],
    handsOn: [
      "Check circulation and feeling beyond the joint before and after padding.",
      "Cool with a wrapped cold pack if the skin is intact.",
      "Do not pull or twist the joint back into place. A field reduction can tear vessels and nerves.",
      "If the hand or foot is pale, cold, and numb, and no help can come, keep the limb supported and seek any possible skilled help. Do not improvise a forceful reduction.",
      "Treat as a possible fracture as well.",
    ],
    monitor: [
      "Recheck colour, warmth, feeling, and movement every 30 minutes.",
      "Increasing numbness or a cold hand or foot is a serious change.",
    ],
    doNot: [
      "Do not pull or twist the joint back into place.",
      "Do not massage the joint.",
      "Do not give food if a procedure may later be needed.",
    ],
    move: [
      "Splint or sling before moving.",
      "Carry the person if the joint is a hip, knee, or ankle. Support the limb so it cannot swing.",
    ],
  },
  "crush-injury": {
    position: [
      "Do not put yourself under an unstable load. Keep the casualty warm and still.",
      "If they are released, lay them flat, treat bleeding, and watch breathing.",
    ],
    handsOn: [
      "Note the time the crush started and the time of release.",
      "If trapped only briefly and you can release them safely, do so, then treat bleeding and shock.",
      "If trapped for a long time, release can cause sudden collapse from the crushed muscle. If no rescue can come and the scene is otherwise safe, release only if leaving them trapped will kill them, and be ready for shock and CPR.",
      "After release, keep them warm and still. If fully alert and not vomiting, give oral rehydration in frequent sips. Do not give potassium-rich salt substitutes.",
      "Watch urine. Dark urine after a crush is a danger sign.",
    ],
    monitor: [
      watch,
      "After release, check pulse, breathing, alertness, and urine every 15–30 minutes for several hours.",
    ],
    doNot: [
      "Do not lift a heavy load if doing so puts you at risk.",
      "Do not give food or drink while they are trapped and unstable, or if they are drowsy.",
      "Do not assume they are fine because they can talk after release.",
    ],
    move: [
      "Stabilise the scene before moving rubble.",
      "After release, carry them. Do not walk a casualty who has been crushed.",
    ],
  },
  amputation: {
    position: [
      "Lay the casualty flat, control bleeding first, and keep them warm.",
      "Raise the legs only if that does not disturb bleeding control.",
    ],
    handsOn: [
      "Control stump bleeding with hard pressure, packing, and a wide tourniquet if a limb will not stop. Note the time.",
      "Cover the stump with a clean dressing.",
      "Wrap the severed part in clean plastic or a clean dressing, then place that package in a bag of cold water. Do not let tissue touch ice or soak in water.",
      "Keep the part with the casualty even if reattachment later seems unlikely.",
      "Treat shock. Give nothing by mouth.",
    ],
    monitor: [
      watch,
      "Log tourniquet time and dressing soak-through.",
    ],
    doNot: [
      "Do not wash the severed part or put it directly on ice.",
      "Do not delay bleeding control to search for the part.",
      "Do not decide yourself that a part cannot be saved.",
    ],
    move: [
      "Control bleeding and warm the casualty before moving.",
      "Carry them with the severed part kept cool and separate from ice.",
    ],
  },
  "impaled-object": {
    position: [
      "Keep the person still in the position found.",
      "If the object is in the chest and breathing is hard, help them into the easiest breathing position without moving the object.",
    ],
    handsOn: [
      "Leave the object in place. It may be plugging the wound.",
      "Press on either side of the object to control bleeding, not on the object itself.",
      "Build padding around the object so it cannot move, then bandage over the padding.",
      "Shorten a long object only if movement is otherwise impossible, and only if you can do so without shifting the embedded end.",
      "Give nothing by mouth. Treat shock and keep them warm.",
    ],
    monitor: [
      watch,
      "Check that the padding still stops the object moving after any shift in position.",
    ],
    doNot: [
      "Do not pull the object out.",
      "Do not cut a long object unless movement is otherwise impossible.",
      "Do not give food or drink.",
    ],
    move: [
      "Stabilise in place if the scene is safe.",
      "Move only if necessary, with the object padded and one person dedicated to stopping it moving.",
    ],
  },
  "internal-bleeding": {
    position: [
      "Lay the person down and raise the legs about 30 cm if injuries allow and breathing is easy.",
      "If they cough or vomit blood, help them into a position that protects the airway, usually on their side if drowsy.",
      "Keep them warm and still.",
    ],
    handsOn: [
      "Treat shock. Do not wait for bruising to appear.",
      "Keep them still. Walking can worsen internal bleeding.",
      "Give nothing by mouth.",
      "Do not give aspirin or ibuprofen.",
      "Be ready for CPR if breathing stops.",
    ],
    monitor: [
      watch,
      "Watch for thirst, a fast pulse, pale clammy skin, abdominal swelling, and falling alertness.",
    ],
    doNot: [
      "Do not wait for bruising before treating shock.",
      "Do not give aspirin or ibuprofen.",
      "Do not let the person walk around.",
    ],
    move: [
      "Keep them still and warm.",
      "Carry flat on a stretcher. Do not sit them up for a long journey unless breathing requires it.",
    ],
  },
  "electric-shock": {
    position: [
      "Do not touch the casualty until the power is off. Switch off the supply if you can do so safely.",
      "Stay well back from high voltage and fallen lines.",
      "Once safe, open the airway. Start CPR if they are not breathing normally. If breathing, use the recovery position.",
    ],
    handsOn: [
      "Separate the casualty from the current only after the power is off, using a dry non-metal object if you must.",
      "Cool electrical burns with clean cool water and cover them. Entry and exit burns can hide deeper injury.",
      "Keep them warm and still. Muscle injury and heart rhythm problems can appear after the shock.",
      "Anyone who collapsed, was burned, or took a high-voltage shock needs prolonged watching even if they wake.",
    ],
    monitor: [
      watch,
      "Watch pulse, breathing, chest pain, and urine colour for 24 hours. Dark urine can follow severe electrical muscle injury.",
    ],
    doNot: [
      "Do not touch a casualty who may still be in contact with current.",
      "Do not use a metal object to move a live wire.",
      "Do not assume a brief shock needs no further watch.",
    ],
    move: [
      "Make the scene safe before any move.",
      "Carry a casualty who collapsed or was burned. Keep burns covered.",
    ],
  },
  "chemical-burn": {
    position: [
      "Move to fresh air if fumes are present. Protect yourself with gloves if you have them.",
      "Sit the casualty so flush water runs off the body, not into the eyes or onto uninjured skin.",
    ],
    handsOn: [
      "Brush off dry powder before wetting it, unless the container says the chemical reacts dangerously with water.",
      "Remove contaminated clothing. Flush the skin with cool running water for at least 20 minutes.",
      "Flush an eye splash for at least 20 minutes with the lids held open.",
      "Do not try to neutralise a chemical with another chemical.",
      "After flushing, cover loosely and keep the person warm. Keep the container or label if it is safe.",
    ],
    monitor: [
      "Recheck pain, blistering, breathing, and vision over the next hours.",
      "Some chemicals keep burning after the splash. Continue watching even after a full flush.",
    ],
    doNot: [
      "Do not neutralise a chemical with another chemical.",
      "Do not apply creams during the flush.",
      "Do not delay flushing to find a special antidote.",
    ],
    move: [
      "Flush first, then move.",
      "Keep contaminated clothing bagged away from the casualty during any carry.",
    ],
  },
  "smoke-inhalation": {
    position: [
      "Get everyone into fresh air. Do not re-enter a smoke-filled building.",
      "Sit a breathing casualty upright. If unconscious and breathing, use the recovery position.",
      "If not breathing normally, start CPR.",
    ],
    handsOn: [
      "Loosen tight clothing. Keep them warm.",
      "Watch the voice and breathing. Hoarseness, soot, or facial burns can mean the airway will swell after they are outside.",
      "If they have a reliever inhaler and are wheezing, help them use it.",
      "Also consider carbon monoxide if the fire was in a closed space.",
      "Stay with them. Breathing difficulty can worsen over the next hours.",
    ],
    monitor: [
      watch,
      "Count breaths and listen for noisy breathing every 15 minutes for the first hours.",
    ],
    doNot: [
      "Do not re-enter a smoke-filled building.",
      "Do not lie a breathless person flat.",
      "Do not assume a cough will settle without watching after a closed-space fire.",
    ],
    move: [
      "Fresh air first.",
      "Carry a breathless or confused casualty upright if possible.",
    ],
  },
  "lightning-strike": {
    position: [
      "A lightning casualty is safe to touch. Move to a safer place if the storm is still overhead, but do not delay CPR once you can reach them.",
      "Open the airway. Start CPR if they are not breathing normally. If breathing, use the recovery position.",
    ],
    handsOn: [
      "Check every casualty. Lightning can throw people and stop breathing without obvious burns.",
      "Start CPR promptly. Lightning casualties can recover if breathing support starts quickly.",
      "Treat burns and keep the person warm.",
      "Watch for confusion, hearing loss, and irregular breathing after they wake.",
      "Do not shelter under an isolated tree while the storm continues.",
    ],
    monitor: [
      watch,
      "Anyone struck needs watching for several hours, even if they regain consciousness quickly.",
    ],
    doNot: [
      "Do not wait for the storm to end before CPR if you can reach the person safely.",
      "Do not assume the person is dead because they are still.",
      "Do not shelter under an isolated tree.",
    ],
    move: [
      "Start CPR and airway care before a long carry.",
      "Move casualties to shelter from further strikes once immediate care is underway.",
    ],
  },
  "animal-bite": {
    position: [
      "Move away from the animal. Sit the person and raise the bitten part if that does not increase bleeding.",
      "If bleeding is heavy, treat as severe bleeding and lay them down.",
    ],
    handsOn: [
      "Wash the wound with soap and clean running water for several minutes. Then irrigate with clean water or field saline.",
      "Control bleeding with pressure, then cover. Do not close a bite tightly.",
      "Bites on the hand, face, or deep punctures infect easily. Keep cleaning and watch closely.",
      "Rabies is not established in UK land animals. A bite abroad, or from a bat, needs urgent washing and any possible medical help.",
      "Watch for infection and tetanus risk. Do not invent an antibiotic dose.",
    ],
    monitor: [
      "Check the wound twice a day for spreading redness, swelling, pus, and fever.",
      "A bite that becomes more painful after the first day needs continued cleaning and watching.",
    ],
    doNot: [
      "Do not close a bite wound tightly yourself.",
      "Do not ignore a cat bite or a human bite.",
      "Do not approach an animal that may bite again.",
    ],
    move: [
      "Most bites can rest after washing.",
      "Evacuate if bleeding will not stop, the bite is on the face or hand and worsening, or fever and red streaks appear.",
    ],
  },
  "bee-wasp-sting": {
    position: [
      "Move away from the insects. Sit the person down.",
      "If anaphylaxis develops, use anaphylaxis positioning: upright if breathing is hardest, flat with legs raised if faint.",
    ],
    handsOn: [
      "If a bee sting is visible, scrape it out sideways. Do not squeeze the venom sac.",
      "Wash the area. Use a wrapped cold pack for pain and swelling.",
      "A sting in the mouth or throat is an emergency. Keep the person upright and watch breathing. A cold drink may ease mouth swelling only if they can swallow safely.",
      "If anaphylaxis develops, use their adrenaline auto-injector if they have one.",
      "Watch for a delayed worsening over several hours.",
    ],
    monitor: [
      "Watch breathing, voice, and facial swelling for at least an hour, and longer after a severe reaction.",
    ],
    doNot: [
      "Do not squeeze a bee sting with tweezers if that bursts the venom sac.",
      "Do not ignore a sting in the mouth or throat.",
      "Do not wait to see if anaphylaxis settles.",
    ],
    move: [
      "A local sting can rest in place.",
      "Keep an anaphylaxis casualty in the safe position and carry them if you must move.",
    ],
  },
  "insect-bites": {
    position: [
      "Sit or lie comfortably. If breathing difficulty or facial swelling develops, use anaphylaxis positioning.",
    ],
    handsOn: [
      "Wash the skin. Avoid scratching.",
      "Use a wrapped cold pack. Keep nails short if you can.",
      "Watch for infection over the next days: heat, spreading redness, or pus.",
      "A spreading rash after a countryside bite can also be Lyme disease. Check the tick entry.",
      "Breathing difficulty or facial swelling is anaphylaxis, not a simple itch.",
    ],
    monitor: [
      "Check the bite daily. Draw around spreading redness with the time.",
    ],
    doNot: [
      "Do not scratch bites open.",
      "Do not ignore a bite that is getting worse rather than better.",
      "Do not use a home remedy that burns the skin.",
    ],
    move: [
      "Ordinary bites do not stop travel.",
      "Treat anaphylaxis in place first, then carry the casualty if needed.",
    ],
  },
  sunburn: {
    position: [
      "Get out of the sun. Rest in shade.",
      "If they are confused or collapsed, treat as heatstroke and cool the whole person.",
    ],
    handsOn: [
      "Cool the skin with cool water or a damp cloth. Do not use ice.",
      "Drink water or oral rehydration. Cover with loose clothing.",
      "Do not burst blisters. Cover broken blisters with a clean non-fluffy cloth.",
      "Paracetamol can ease pain if the packet advice is followed.",
      "Keep burned skin out of further sun, including glare from sea and sand.",
    ],
    monitor: [
      "Check for fever, dizziness, and blistering over 24 hours.",
      "A baby or young child with widespread sunburn needs closer watching for dehydration.",
    ],
    doNot: [
      "Do not burst blisters.",
      "Do not put ice directly on sunburn.",
      "Do not return burned skin to strong sun.",
    ],
    move: [
      "Rest in shade.",
      "Move a heatstroke casualty only after cooling has started.",
    ],
  },
  blisters: {
    position: [
      "Sit and take the boot or kit off. Keep the foot clean and dry.",
    ],
    handsOn: [
      "Stop the rubbing. Wash and dry the area.",
      "Cover an intact blister with a dressing or blister plaster.",
      "If a blister has burst, clean it, leave clean loose skin in place, and cover it.",
      "Change wet socks. Pad the rubbing point before walking again.",
      "If pus, spreading redness, or red streaks appear, treat as a wound infection.",
    ],
    monitor: [
      "Check the blister at every stop. Infection on a long walk can stop the whole group.",
    ],
    doNot: [
      "Do not burst a blister unless it is large, painful, and you can do so cleanly.",
      "Do not pull off the roof of a clean burst blister.",
      "Do not keep walking in the same wet rubbing boot if you can change it.",
    ],
    move: [
      "Treat the blister before the next march.",
      "Slow the pace or carry kit for someone whose foot is infected or badly broken.",
    ],
  },
  "trench-foot": {
    position: [
      "Sit the person with feet raised and rested, off wet ground.",
      "Keep the rest of the body warm.",
    ],
    handsOn: [
      "Remove wet socks and boots. Dry the feet gently.",
      "Rewarm with dry insulation. Do not use fierce direct heat or a fire on numb skin.",
      "Keep feet dry and elevated. Change into dry socks.",
      "Do not rub or massage injured feet.",
      "Blisters and broken skin need clean covering and infection watch.",
    ],
    monitor: [
      "Check colour, feeling, swelling, and skin breakdown twice a day.",
      "Pain on rewarming is common. Numbness that does not improve, black skin, or fever is serious.",
    ],
    doNot: [
      "Do not rub or massage injured feet.",
      "Do not walk further than necessary on damaged feet.",
      "Do not put numb feet next to a fire or hot bottle.",
    ],
    move: [
      "Rest the feet before further walking.",
      "Carry the person if the feet are numb, blistered, or broken down.",
    ],
  },
  fever: {
    position: [
      "Keep the person comfortable, sitting or lying, in a cool but not cold place.",
      "If confused or hard to wake, use the recovery position if breathing and watch the airway.",
    ],
    handsOn: [
      "Offer fluids. Oral rehydration is useful if they are not drinking well.",
      "Do not wrap a feverish person in heavy bedding.",
      "Paracetamol or ibuprofen can reduce discomfort if the packet advice is followed. Do not give aspirin to anyone under 16.",
      "Look for danger signs: non-fading rash, stiff neck, severe headache, breathing difficulty, seizure, or confusion.",
      "A baby under 3 months with fever, or a floppy child, needs continuous watching and any possible evacuation.",
    ],
    monitor: [
      watch,
      "Log fever by touch or thermometer, drinking, urine, rash, and alertness every few hours, and every 30 minutes if danger signs appear.",
    ],
    doNot: [
      "Do not give aspirin to anyone under 16.",
      "Do not sponge a child with cold water or alcohol.",
      "Do not ignore fever with a rash that does not fade.",
    ],
    move: [
      "Rest and fluids if the person is alert and drinking.",
      "Carry a confused, floppy, or breathing-impaired casualty.",
    ],
  },
  vomiting: {
    position: [
      "Sit the person up, or turn them on their side if drowsy, so vomit drains.",
      "If vomiting follows a head injury, also use head-injury care.",
    ],
    handsOn: [
      "Wait until vomiting eases, then give teaspoon sips of oral rehydration. Increase slowly.",
      "Do not give large drinks at once.",
      "Vomiting blood, coffee-ground vomit, severe belly pain, or collapse is an emergency. Keep them nil by mouth and treat shock.",
      "Wash hands and keep a bowl within reach.",
      "If they cannot keep any fluid down and urine stops, keep trying small sips and watch for shock.",
    ],
    monitor: [
      watch,
      "Log each vomit, whether any fluid stayed down, and urine output.",
    ],
    doNot: [
      "Do not give large drinks at once.",
      "Do not leave a drowsy person lying on their back.",
      "Do not ignore vomiting after a blow to the head.",
    ],
    move: [
      "Keep them on their side if drowsy.",
      "Carry a drowsy or bleeding casualty. Do not give drinks during the carry.",
    ],
  },
  "abdominal-pain": {
    position: [
      "Help them rest in the position they find most comfortable, often on their side or back with knees drawn up.",
      "If they collapse or the belly becomes rigid, lay them down, keep them warm, and treat shock.",
      "In pregnancy, also use pregnancy emergency care and left-side lying if faint.",
    ],
    handsOn: [
      "Keep them still. Do not give food, laxatives, or a hot water bottle on the abdomen.",
      "Nil by mouth if pain is severe, the belly is rigid, or vomiting continues. Tiny water sips only if they are severely dry and fully alert.",
      "Do not give aspirin or ibuprofen for undiagnosed severe abdominal pain. Paracetamol is the safer choice if they can swallow.",
      "Watch for a board-like belly, fever, fainting, vomiting blood, or pain that moves to the lower right side.",
      "Do not press hard on a very tender abdomen.",
    ],
    monitor: [
      watch,
      "Log pain site, fever, vomiting, bowel movements, and whether the belly is soft or rigid.",
    ],
    doNot: [
      "Do not give food, laxatives, or a hot water bottle on the abdomen.",
      "Do not give aspirin or ibuprofen for undiagnosed severe belly pain.",
      "Do not wait overnight if pain is severe and worsening.",
    ],
    move: [
      "Keep them resting in the comfortable position.",
      "Carry them if the belly is rigid, they have fainted, or pain is severe. Do not make them walk.",
    ],
  },
  "urinary-infection": {
    position: [
      "Let them rest and pass urine when needed. Keep them warm.",
      "If fever, back pain, and confusion appear, treat as possible sepsis and lie them down.",
    ],
    handsOn: [
      "Encourage frequent drinks if they can swallow. Oral rehydration helps if intake is poor.",
      "Fever, loin pain, vomiting, pregnancy, or a man or child with these symptoms means the infection may have reached the kidneys.",
      "Paracetamol can ease pain if the packet advice is followed.",
      "If a prescribed antibiotic for this person is on hand, follow that prescription and finish the course. Do not invent a dose.",
      "In older people, sudden confusion may be the first sign. Watch alertness closely.",
    ],
    monitor: [
      "Log fever, back pain, vomiting, urine colour, and alertness twice a day, and every 30 minutes if they become confused.",
    ],
    doNot: [
      "Do not ignore a urine infection in pregnancy, a child, or a confused older person.",
      "Do not rely on leftover antibiotics.",
      "Do not wait if fever and back pain appear.",
    ],
    move: [
      "Rest and fluids if symptoms are mild.",
      "Carry anyone who is confused, vomiting, or feverish with back pain.",
    ],
  },
  hyperglycaemia: {
    position: [
      "If alert, let them rest sitting or lying as they prefer.",
      "If drowsy and breathing, use the recovery position. If breathing stops, start CPR.",
    ],
    handsOn: [
      "If you cannot tell high sugar from low sugar and they can swallow, give fast sugar. Untreated low sugar is the more immediate danger.",
      "If high sugar is clear and they are fully alert, give sugar-free fluids, preferably water or oral rehydration. No sugary drinks.",
      "If they know their own diabetes plan and still have insulin, do not stop insulin because they are ill.",
      "Do not give insulin unless you are trained to follow that person's plan. Do not invent a dose.",
      "Deep sighing breathing, fruity breath, vomiting, or drowsiness is ketoacidosis. See that entry.",
    ],
    monitor: [
      watch,
      "Log thirst, urine, breathing pattern, vomiting, and alertness. Check a meter if one is available.",
    ],
    doNot: [
      "Do not leave a drowsy person alone.",
      "Do not give insulin by guesswork.",
      "Do not give sugary drinks once high sugar is clear and they are alert.",
    ],
    move: [
      "Keep them resting and drinking if alert.",
      "Carry a drowsy casualty on their side.",
    ],
  },
  "dental-abscess": {
    position: [
      "Sit them upright, especially if the face is swollen.",
      "If swallowing or breathing is affected, keep them upright and watch the airway continuously.",
    ],
    handsOn: [
      "Rinse with warm salt water if they can do so safely: about 1 level teaspoon of salt in a cup of boiled, cooled water.",
      "Paracetamol or ibuprofen can help if the packet advice is followed and they can swallow.",
      "Do not lance a swelling. Do not put aspirin on the gum.",
      "Facial swelling that spreads toward the eye or neck, fever, or difficulty swallowing needs continuous watching.",
      "If breathing becomes difficult, treat as an airway emergency.",
    ],
    monitor: [
      "Check swelling, fever, swallowing, and breathing twice a day, and hourly if swelling is spreading.",
    ],
    doNot: [
      "Do not put aspirin directly on the gum.",
      "Do not lance a swelling yourself.",
      "Do not ignore facial swelling.",
    ],
    move: [
      "Keep them upright if the face is swollen.",
      "Evacuate urgently if swallowing or breathing is affected.",
    ],
  },
  earache: {
    position: [
      "Sit them comfortably. If ear symptoms follow a head injury, use head-injury positioning and keep the neck still if needed.",
    ],
    handsOn: [
      "Simple pain relief can help if the packet advice is followed.",
      "Keep the ear dry if there is discharge. Do not poke cotton buds or tools into the ear.",
      "Do not dig out an insect or object unless you can see it easily and remove it without pushing it deeper.",
      "Blood or clear fluid from the ear after a head injury is a serious sign. Do not plug the ear tightly.",
      "Fever and a very unwell child need closer watching.",
    ],
    monitor: [
      "Check pain, fever, discharge, hearing, and alertness daily, and immediately after any head injury.",
    ],
    doNot: [
      "Do not poke cotton buds or tools into the ear.",
      "Do not try to dig out an object you cannot see easily.",
      "Do not ignore ear symptoms after a head injury.",
    ],
    move: [
      "Ordinary earache can rest in place.",
      "Treat a head injury with ear fluid as a serious head injury and carry the casualty if needed.",
    ],
  },
  "sore-throat": {
    position: [
      "Sit them upright. Do not lie a person flat if swallowing or breathing is difficult.",
      "If they are drooling and struggling to breathe, keep them upright and do not examine the throat with a spoon.",
    ],
    handsOn: [
      "Offer cool drinks if they can swallow. Do not force food or drink.",
      "Simple pain relief can help if they can take it.",
      "A muffled voice, drooling, inability to swallow saliva, or breathing difficulty is an airway emergency. Keep them calm and upright.",
      "Watch children closely. A child who cannot swallow saliva needs continuous airway watch.",
      "If breathing stops, start CPR.",
    ],
    monitor: [
      "Check voice, drooling, swallowing, and breathing every 30 minutes if the throat is severe.",
    ],
    doNot: [
      "Do not force food or drink if swallowing is difficult.",
      "Do not examine the throat with a spoon if the person is drooling and struggling to breathe.",
      "Do not wait if breathing is affected.",
    ],
    move: [
      "Keep an airway-risk casualty upright and watched.",
      "Carry them sitting up. Do not lay them flat.",
    ],
  },
  "allergic-rash": {
    position: [
      "Sit them comfortably if breathing is normal.",
      "If wheeze, throat tightness, or collapse develops, switch to anaphylaxis positioning.",
    ],
    handsOn: [
      "Stop contact with the likely trigger if you can do so safely.",
      "A non-drowsy antihistamine can help a mild rash if the person can take it and the packet advice is followed.",
      "Watch for breathing difficulty or swelling of the tongue or throat.",
      "If anaphylaxis develops, use their adrenaline auto-injector if they have one.",
      "Do not leave a person with developing facial swelling alone.",
    ],
    monitor: [
      "Watch breathing and swelling for at least an hour after a new rash, and longer if the face is swelling.",
    ],
    doNot: [
      "Do not treat breathing difficulty as a simple rash.",
      "Do not give a medicine the person is allergic to.",
      "Do not leave developing facial swelling unwatched.",
    ],
    move: [
      "A mild rash can rest in place.",
      "Treat anaphylaxis before any carry.",
    ],
  },
  "pregnancy-emergency": {
    position: [
      "If more than about 20 weeks pregnant and faint, help her lie on her left side. This is the left lateral tilt.",
      "If birth is imminent, help her into the position she finds possible, often semi-sitting or on her side. Do not leave her flat on her back for a long time late in pregnancy.",
      "After birth, keep her lying down if bleeding is heavy, and keep the baby skin to skin and covered.",
    ],
    handsOn: [
      "Bleeding, severe pain, seizure, waters breaking early, or reduced baby movements is an emergency. Keep her warm and watched.",
      "Save any passed tissue or clots if this can be done without delay.",
      "If the baby is born, do not pull on the cord or the baby. Dry the baby, keep the baby warm against the mother, and keep the airway clear.",
      "Heavy bleeding after birth: keep her lying down, rub the womb firmly through the abdomen if it is soft, and keep the baby suckling if both are well enough. Treat shock.",
      "A seizure in pregnancy: protect her from injury, do not restrain her, and use the recovery position on her left side when the seizure stops.",
      "Give nothing by mouth if she is drowsy, fitting, or bleeding heavily.",
    ],
    monitor: [
      watch,
      "Log bleeding amount, pain, baby movements if still pregnant, and after birth whether the womb stays firm and bleeding slows.",
      "Watch the newborn's breathing, colour, and warmth.",
    ],
    doNot: [
      "Do not ignore bleeding in pregnancy.",
      "Do not give medicines unless they are her prescribed emergency plan.",
      "Do not pull on the cord or baby.",
      "Do not leave a late-pregnancy casualty flat on her back if she feels faint.",
    ],
    move: [
      "Keep her on her left side if faint and still pregnant.",
      "Carry her on her side. After birth, carry mother and baby together, both kept warm.",
    ],
  },
  "mental-health-crisis": {
    position: [
      "Stay with the person if it is safe. Sit where you can both leave if needed.",
      "If they have injured themselves or taken an overdose, treat that emergency and use the recovery position if they are unconscious and breathing.",
    ],
    handsOn: [
      "Speak calmly and listen. Take talk of suicide seriously.",
      "Remove obvious means of harm only if you can do so without putting yourself in danger.",
      "If they have taken an overdose or injured themselves, give the matching first aid. Do not make them vomit.",
      "Do not leave a person in immediate danger alone. Share the watch with another adult if you can.",
      "If phones are dead, stay present, keep the place safe, and seek any other human help that can reach you. Samaritans on 116 123 is for when a phone works.",
    ],
    monitor: [
      "Keep a calm watch. Note injuries, medicines taken, and whether the person can stay safe with company.",
      "If overdose or self-injury is possible, also log pulse, breathing, and AVPU.",
    ],
    doNot: [
      "Do not leave a person in immediate danger alone.",
      "Do not argue, judge, or promise to keep a secret that hides immediate risk.",
      "Do not put yourself in danger if the person is violent. Keep a safe distance.",
    ],
    move: [
      "Do not force a move that increases danger.",
      "If they must move, stay with them. Treat injuries before a long journey.",
    ],
  },
  "panic-attack": {
    position: [
      "Help them sit somewhere safe, upright, with space around them.",
      "If this could be a heart attack, asthma, or anaphylaxis, use that condition's position instead.",
    ],
    handsOn: [
      "Stay with them. Speak calmly. Do not tell them to snap out of it.",
      "Encourage slow breathing: breathe in gently, then breathe out for longer than the in-breath.",
      "If there is chest pain, collapse, or breathing difficulty and you are unsure, treat it as a medical emergency.",
      "Loosen tight clothing. Offer water only if they can swallow calmly.",
      "Stay until the attack settles. They should not be left alone while symptoms are severe.",
    ],
    monitor: [
      "If symptoms are new, severe, or include chest pain, log pulse, breathing, and alertness and keep watching after the panic eases.",
    ],
    doNot: [
      "Do not tell the person to snap out of it.",
      "Do not assume chest pain is panic without considering a heart attack.",
      "Do not leave them alone while symptoms are severe.",
    ],
    move: [
      "Stay in a safe place until the attack settles.",
      "If you are unsure it is panic, do not walk them off as if nothing is wrong.",
    ],
  },
  "broken-nose": {
    position: [
      "Sit the person leaning forward to control bleeding.",
      "If there was a heavy blow, also check head injury and alertness.",
    ],
    handsOn: [
      "Pinch the soft part of the nose for 10–15 minutes. Do not tilt the head back.",
      "Use a wrapped cold pack on the swelling.",
      "Do not try to straighten the nose yourself.",
      "Clear fluid from the nose after a blow can be a serious head injury. Do not plug the nose tightly.",
      "If breathing through the nose is blocked, let them breathe through the mouth and watch for head injury.",
    ],
    monitor: [
      "Check bleeding, swelling, vision, and alertness. Recheck after the first hour and again later the same day.",
    ],
    doNot: [
      "Do not try to straighten the nose yourself.",
      "Do not tilt the head back during a nosebleed.",
      "Do not ignore a blow that also caused loss of consciousness.",
    ],
    move: [
      "Keep them leaning forward until bleeding stops.",
      "If there is a head injury, follow head-injury moving rules.",
    ],
  },
  "diabetic-ketoacidosis": {
    position: [
      "If alert, let them rest. If drowsy and breathing, use the recovery position.",
      "Deep sighing breathing is the body trying to correct the acid. Do not lie a drowsy casualty face up.",
      "If breathing stops, start CPR.",
    ],
    handsOn: [
      "If they still have their own insulin and can follow their sick-day plan, do not stop insulin just because they are not eating.",
      "If they can swallow and are fully alert, give plain water or oral rehydration in frequent sips. No sugary drinks.",
      "Do not force drink if they are vomiting repeatedly or drowsy.",
      "Do not invent an insulin dose. Food, herbs, and willpower do not replace insulin.",
      "Keep insulin, meter, and medicine list with them. Seek any possible evacuation immediately. This can worsen within hours.",
    ],
    monitor: [
      watch,
      "Log breathing depth, vomiting, alertness, urine, and meter readings if available. Fruity breath and sighing breaths are danger signs.",
    ],
    doNot: [
      "Do not stop basal insulin because the person is ill or not eating.",
      "Do not treat this as ordinary flu or a hangover.",
      "Do not give extra sugar or herbal remedies as a substitute for insulin.",
    ],
    move: [
      "This casualty needs evacuation as soon as any route exists.",
      "Carry them on their side if drowsy. Keep fluids going only while they are fully alert.",
    ],
  },
  "adrenal-crisis": {
    position: [
      "Lay them down and keep them warm. Raise the legs if they are shocked and breathing allows.",
      "If unconscious and breathing, use the recovery position. If breathing stops, start CPR.",
    ],
    handsOn: [
      "If they have an emergency hydrocortisone injection and someone is trained to give it, use it as their plan describes. Do not invent a dose.",
      "If they can swallow and have their steroid tablets, follow their sick-day plan. Illness usually means more steroid, not less. Do not stop long-term steroids suddenly.",
      "If they are vomiting and cannot keep tablets down, they need their emergency injection if one exists, and continuous watching.",
      "If fully alert, give oral rehydration in small sips.",
      "Keep their steroid card or medicine list with them.",
    ],
    monitor: [
      watch,
      "Log vomiting, alertness, pulse, and whether steroid tablets or the emergency injection were given, with the time.",
    ],
    doNot: [
      "Do not stop long-term steroid tablets suddenly.",
      "Do not wait overnight if a steroid-dependent person is vomiting or collapsing.",
      "Do not assume tiredness after stopping steroids is ordinary fatigue.",
    ],
    move: [
      "Keep them warm and lying down.",
      "Carry them. A steroid-dependent person who is vomiting should not walk a long distance.",
    ],
  },
};

export function gridDownCare(id: string): GridDownCare | undefined {
  return GRID_DOWN[id];
}
