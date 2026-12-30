import type { Kind } from "./kinds";
import { TOPICS } from "./topics";

export type Service = {
  path: string; group: "curtains" | "blinds" | "service";
  name: string; short: string; line: string;
  title: string; description: string; h1: string; lead: string;
  kind: Kind;
  photos?: string[];
  sections: { h: string; p: string[]; list?: string[] }[];
  good: string[]; think: string[];
  faqs: [string, string][];
  related: string[];
};

export const SERVICES: Service[] = [
  {
    path: "/curtains/pleated-curtains/", group: "curtains", kind: "pleat",
    name: "Pleated curtains", short: "Pleated", line: "Sewn folds at the top that hold their shape. The classic bedroom and living room curtain.",
    title: "Pleated Curtains in Kozhikode | Arthouse",
    description: "Pleated curtains stitched to your window size in Kozhikode. See how pleats hang, which cloth suits them and what to measure. Visit Arthouse, Pallikandy.",
    h1: "Pleated curtains in Kozhikode, stitched to your window",
    lead: "The folds are sewn in at the top, so the curtain falls in the same neat lines every time you close it. It suits a room you want to feel finished and a little formal.",
    photos: ["pleated-curtains-grey-bedroom"],
    sections: [
      { h: "How a pleated curtain works", p: ["At the top of the curtain the cloth is gathered and stitched into small, evenly spaced pleats. Hooks behind the pleats hang from gliders in a track. Below the stitching the cloth opens out into deep vertical folds.", "Because the fold is stitched and not just pushed together, a pleated curtain looks full even when it is closed across the whole window."] },
      { h: "Choosing the cloth", p: ["Pleats need a cloth with some body. Dimout, textured plain cloth and velvet hold a crisp line. Very thin nets can be pleated too, and are usually hung on a second track behind the main curtain.", "If the room gets strong afternoon sun, ask to see dimout and blackout cloth before you fix the colour. The same shade can look quite different in a heavier cloth."] },
      { h: "Track, pelmet and length", p: ["A pleated curtain can hang from a ceiling track, a wall track or behind a pelmet box that hides the track completely. Floor length looks best in bedrooms and living rooms. If there is a bed, a study table or a sill in the way, a Roman blind on that window is often tidier."] },
    ],
    good: ["Bedrooms and living rooms", "Wide windows and balcony doors", "Heavier cloth such as dimout or velvet", "Rooms with a pelmet or false ceiling recess"],
    think: ["The stack at each side takes some space when open, so allow extra track beyond the window", "It uses more cloth than a flat blind"],
    faqs: [
      ["How much cloth does a pleated curtain need?", "It depends on the window width, the height and how full you want the folds. We work it out from your measurements and show it in the estimate, so you do not have to calculate metres yourself."],
      ["Can pleated curtains be motorised?", "Yes. They can run on a motorised track and open with a remote. It is best decided before the track is fitted, because the motor needs a power point close by."],
      ["Can I have a sheer curtain behind it?", "Yes. Two tracks are fitted, one behind the other. The sheer stays closed in the day and the main curtain closes at night."],
    ],
    related: ["/curtains/sheer-curtains/", "/curtains/ripple-fold-curtains/", "/motorised-curtains/"],
  },
  {
    path: "/curtains/ripple-fold-curtains/", group: "curtains", kind: "ripple",
    name: "Ripple fold curtains", short: "Ripple fold", line: "One soft, even wave from wall to wall. Clean and modern, and it stacks away slim.",
    title: "Ripple Fold (Wave) Curtains in Kozhikode | Arthouse",
    description: "Ripple fold (wave) curtains made to size in Kozhikode: even waves, slim stacking and motor-ready tracks. See how they hang and enquire on WhatsApp.",
    h1: "Ripple fold curtains in Kozhikode",
    lead: "Also called wave curtains. The cloth runs along the track in one continuous S shape, with no stitched pleats and no rings, so tall and wide windows look calm and uncluttered.",
    photos: ["blue-curtains-living-room"],
    sections: [
      { h: "What makes the wave even", p: ["The gliders in a ripple fold track are held at a fixed distance from each other. The curtain clips on to them, so every wave comes out the same size from one end of the window to the other.", "Seen from the room there is almost nothing at the top but cloth. That is why this style is often chosen where the track sits inside a ceiling recess."] },
      { h: "Where it looks best", p: ["Full wall windows, sliding doors and double height living rooms. The straight lines draw the eye upwards, and because the waves nest into each other the curtain gathers into a slim stack when it is open."] },
      { h: "Cloth that suits a wave", p: ["Choose cloth that falls easily: soft plain weaves, dimout and good sheers. Very stiff cloth fights the curve and very light cloth can drift out of line, so look at a sample hanging, not lying flat on a table."] },
    ],
    good: ["Large windows and sliding doors", "Modern interiors with ceiling recesses", "Homes planning motorised curtains", "Sheer and main curtain in the same style"],
    think: ["It needs its own type of track, so an old rod cannot be reused", "The front and back both show, so choose a cloth that looks good on both sides"],
    faqs: [
      ["What is the difference between ripple fold and pleated curtains?", "Pleats are stitched into the cloth and look more formal. A ripple fold gets its shape from the track, so the folds are rounder, softer and stack into less space."],
      ["Are ripple fold and wave curtains the same?", "Yes. Both names are used for a curtain that hangs in one continuous wave from evenly spaced gliders."],
      ["Does ripple fold work with a motor?", "Yes, it is one of the best styles for a motorised track because the curtain moves smoothly and stacks neatly."],
    ],
    related: ["/motorised-curtains/", "/curtains/sheer-curtains/", "/curtains/pleated-curtains/"],
  },
  {
    path: "/curtains/eyelet-curtains/", group: "curtains", kind: "eyelet",
    name: "Eyelet curtains", short: "Eyelet", line: "Metal rings that slide on a visible rod. Simple to use and easy to take down for washing.",
    title: "Eyelet (Ring) Curtains in Kozhikode | Arthouse",
    description: "Eyelet (ring) curtains with aluminium or stainless steel fittings, stitched to size in Kozhikode. Easy to slide, remove and wash. Enquire at Arthouse.",
    h1: "Eyelet curtains in Kozhikode, with aluminium or steel fittings",
    lead: "Rings are set into the top of the curtain and a rod passes through them. It is the simplest style to live with: slide it by hand, lift the rod off and wash it.",
    sections: [
      { h: "How eyelet curtains hang", p: ["Each ring turns the cloth one way and then the other, which makes large, rounded folds. The rod stays in view, so it becomes part of the look of the room."] },
      { h: "Aluminium or stainless steel", p: ["We make eyelet curtains with a choice of two fittings.", "Aluminium is lighter and costs less. It suits normal windows and light to medium cloth.", "Stainless steel (SS) is stronger and resists rust. It is worth the difference for wide spans, heavy cloth and homes near the sea, where salt in the air is hard on metal."] },
      { h: "Good everyday choice", p: ["Eyelet curtains suit rented homes, children's rooms, hostels and any window where the curtain is washed often. There are no hooks to remove and put back."] },
    ],
    good: ["Bedrooms, children's rooms and rented homes", "Curtains that are washed often", "Windows where a visible rod looks right", "Simple hand operation"],
    think: ["Light can show above the rod because the curtain starts slightly below it", "A long rod needs a centre support, which the rings cannot pass"],
    faqs: [
      ["Which is better, aluminium or SS for curtains near the beach?", "Stainless steel is the safer choice close to the sea because it stands up better to salt air. Tell us where the house is and we will suggest the fitting."],
      ["Can eyelet curtains be blackout?", "Yes, with blackout cloth. A little light will still come in above the rod, so for a very dark room a pleated curtain on a ceiling track does a better job."],
      ["Can I wash them at home?", "Many everyday curtain cloths can be washed gently, but some should be dry cleaned. Ask us about the cloth you pick before you wash it."],
    ],
    related: ["/curtains/pleated-curtains/", "/curtains/blackout-curtains/", "/curtain-fabrics/"],
  },
  {
    path: "/curtains/blackout-curtains/", group: "curtains", kind: "blackout",
    name: "Blackout and dimout curtains", short: "Blackout", line: "Cloth that cuts strong sun and street light, for better sleep and cooler afternoons.",
    title: "Blackout Curtains in Kozhikode | Arthouse",
    description: "Blackout and dimout curtains stitched to size in Kozhikode. Learn the difference, how to stop light at the edges and which rooms need which cloth.",
    h1: "Blackout and dimout curtains in Kozhikode",
    lead: "If the morning sun wakes you or the TV is hard to see at noon, the cloth matters more than the style. We stock dimout and pure blackout cloth and stitch it as any curtain type.",
    photos: ["pleated-curtains-grey-bedroom"],
    sections: [
      { h: "Dimout or blackout?", p: ["Dimout cloth cuts most of the light and softens the room. It hangs naturally, comes in more colours and is enough for most bedrooms and living rooms.", "Pure blackout cloth is made to stop light coming through the cloth itself. Choose it for home theatres, for babies who sleep in the day and for people who work night shifts."] },
      { h: "Stopping light at the edges", p: ["Even the best cloth lets light in around it if the curtain is too small. What helps:"], list: ["Fix the track close to the ceiling, or inside a pelmet or recess", "Let the curtain run well past both sides of the window", "Bring the length down to the floor", "Overlap the two halves in the middle"] },
      { h: "Heat as well as light", p: ["West-facing rooms in Kozhikode take hard sun from afternoon to evening. A lined or blackout curtain that is closed before the sun reaches the window helps to keep the room more comfortable. A roller blackout blind behind a lighter curtain does the same job in less space."] },
    ],
    good: ["Bedrooms facing east or west", "Home theatres and TV rooms", "Babies, night-shift workers and light sleepers", "Clinics and meeting rooms with projectors"],
    think: ["Blackout cloth is heavier, so the track and brackets must suit the weight", "With the curtain closed you will need a light on in the day"],
    faqs: [
      ["Will a blackout curtain make the room completely dark?", "The cloth blocks the light, but some can still enter at the top, sides and bottom. A ceiling track, extra width and floor length reduce it a great deal."],
      ["Is dimout enough for a bedroom?", "For most people, yes. Choose pure blackout if you sleep in the day or are sensitive to light."],
      ["Do you have blackout blinds too?", "Yes. Roller blinds are available in blackout material, and Roman blinds can be made with blackout cloth."],
    ],
    related: ["/blinds/roller-blinds/", "/curtains/pleated-curtains/", "/curtain-fabrics/"],
  },
  {
    path: "/curtains/sheer-curtains/", group: "curtains", kind: "sheer",
    name: "Sheer and net curtains", short: "Sheer", line: "Light, see-through cloth that keeps the daylight and softens the view from outside.",
    title: "Sheer & Net Curtains in Kozhikode | Arthouse",
    description: "Sheer and net curtains stitched to size in Kozhikode. Daytime privacy with natural light, on their own or behind a main curtain. See samples at Arthouse.",
    h1: "Sheer and net curtains in Kozhikode",
    lead: "Sheers let you keep the daylight without putting the whole room on show. Most homes pair them with a heavier curtain for the night.",
    photos: ["brown-curtains-sheer-bedroom"],
    sections: [
      { h: "What a sheer does", p: ["In the day, when it is brighter outside than inside, a sheer blurs the view into the room while you can still see out. It also spreads harsh sunlight, so the room feels evenly lit and there is less glare on screens.", "After dark this turns around. With the lights on, people outside can see in. That is why a second curtain or a blind is needed for the night."] },
      { h: "Net, cotton sheer or liquid sheer", p: ["Nets are open and airy, and are the simplest choice for daily use. Cotton sheers have a natural, slightly uneven texture. Liquid and crystal sheers are smooth and fall in fluid lines, which suits tall windows and ripple fold tracks."] },
      { h: "Two curtains on one window", p: ["The usual arrangement is a double track, with the sheer near the glass and the main curtain in front. Plan for both from the start so that the pelmet or ceiling recess is deep enough."] },
    ],
    good: ["Living and dining rooms", "Ground floor windows facing a road", "Pairing with blackout or dimout curtains", "Rooms that need soft, even daylight"],
    think: ["No privacy at night with the lights on", "It does not darken the room or stop much heat by itself"],
    faqs: [
      ["Can people see through sheer curtains?", "Not clearly in the day, when it is brighter outside. At night with the lights on, yes, so add a main curtain or a blind."],
      ["Can sheer curtains be used alone?", "Yes, in rooms where you do not need privacy at night, such as a sit-out, a stair landing or an upper floor living room."],
      ["Can you add a sheer to my existing curtain?", "Often, if there is space for a second track. Send a photo of the window with the curtain open and we will tell you what is possible."],
    ],
    related: ["/curtains/ripple-fold-curtains/", "/curtains/blackout-curtains/", "/curtain-fabrics/"],
  },
  {
    path: "/curtains/pvc-outdoor-curtains/", group: "curtains", kind: "pvc",
    name: "PVC outdoor curtains", short: "PVC outdoor", line: "Weather-ready curtains for balconies, sit-outs and work areas that take rain and sun.",
    title: "PVC Balcony & Rain Curtains in Kozhikode | Arthouse",
    description: "PVC outdoor curtains for balconies, sit-outs and work areas in Kozhikode. Keep monsoon rain and hard sun out, made to the size of your opening.",
    h1: "PVC outdoor curtains for balconies and sit-outs in Kozhikode",
    lead: "Kerala rain does not fall straight down. A PVC outdoor curtain closes the open side of a balcony or sit-out when it pours, and moves out of the way when it stops.",
    sections: [
      { h: "Where it helps", p: ["Balconies where the floor gets wet, sit-outs with furniture, a work area behind the kitchen, a car porch side that faces the wind, and shop fronts that take direct sun."] },
      { h: "Why PVC and not cloth", p: ["PVC does not soak up water, so it can be wiped down and used again soon after rain. Ordinary curtain cloth left outdoors stays damp, stains and fades."] },
      { h: "Fixing it well", p: ["Wind is the real test outdoors. The curtain has to be fixed to a solid beam or wall and held at the bottom so it does not flap. Measure the full opening, note any railing, and tell us which way the rain comes in."] },
    ],
    good: ["Balconies and sit-outs", "Kitchen work areas", "Shop fronts facing the sun", "Keeping rain off furniture and floors"],
    think: ["Raise or secure it in very strong wind", "Air does not pass through it, so open it when the weather is good"],
    faqs: [
      ["Will a PVC curtain stop monsoon rain on my balcony?", "It keeps out most driven rain when it covers the full opening and is held at the bottom. Water can still come in at open gaps, so correct measurement matters."],
      ["How do I clean it?", "Wipe it with a soft cloth, water and mild soap, and let it dry before it is rolled or folded for a long time."],
      ["Can it be fitted on an apartment balcony?", "Usually, yes. Check your apartment association's rules on the look of the outside first."],
    ],
    related: ["/blinds/roller-blinds/", "/blinds/venetian-blinds/", "/measuring-and-installation/"],
  },
  {
    path: "/blinds/roman-blinds/", group: "blinds", kind: "roman",
    name: "Roman blinds", short: "Roman", line: "Soft cloth that lifts in flat folds. The warmth of a curtain in the space of a blind.",
    title: "Roman Blinds in Kozhikode | Arthouse",
    description: "Roman blinds made to size in Kozhikode, in the cloth of your choice. Hand operated, stitchless or automatic. See our fitted work and enquire.",
    h1: "Roman blinds in Kozhikode, in the cloth you choose",
    lead: "A Roman blind is cloth, not plastic or metal. It hangs flat when it is down and lifts into neat horizontal folds, so it sits well inside the timber window frames common in Kerala homes.",
    photos: ["roman-blinds-corner-windows", "roman-blind-bedroom"],
    sections: [
      { h: "How a Roman blind works", p: ["Rods run across the back of the cloth. A cord or chain draws them up one after another, and the cloth folds in between. You can stop at any height."] },
      { h: "The three ways we make them", p: ["Standard Roman blinds work with a cord or chain at the side.", "Stitchless Roman blinds have no stitch lines showing across the front, for a cleaner face on plain cloth.", "Automatic Roman blinds use a motor in the top tube and a remote. They are useful above a bed, a counter or a stair where a chain is hard to reach."] },
      { h: "Inside or outside the frame", p: ["Fitted inside the frame, the blind shows off the timber and leaves the wall clear. Fitted outside, it covers the frame and blocks more light. We check the depth of the frame when we measure, because window handles and grilles can get in the way."] },
    ],
    good: ["Bedroom windows behind a headboard", "Study tables and kitchen counters", "Windows with good timber frames", "Matching curtains in the same cloth"],
    think: ["Very wide windows are better split into two blinds", "The folds cover the top part of the glass even when the blind is up"],
    faqs: [
      ["Can Roman blinds match my curtains?", "Yes. They are made from curtain cloth, so a Roman blind and a curtain in the same room can use the same material."],
      ["What does stitchless mean?", "The rods are held without stitch lines showing on the front, so plain cloth looks smooth from top to bottom."],
      ["Are Roman blinds good for a west-facing bedroom?", "Yes, with dimout or blackout cloth, and fitted outside the frame if you want less light at the edges."],
    ],
    related: ["/blinds/zebra-blinds/", "/curtain-fabrics/", "/motorised-curtains/"],
  },
  {
    path: "/blinds/zebra-blinds/", group: "blinds", kind: "zebra",
    name: "Zebra blinds", short: "Zebra", line: "Solid and sheer bands that slide past each other to go from daylight to privacy.",
    title: "Zebra Blinds (Day & Night) in Kozhikode | Arthouse",
    description: "Zebra blinds made to your window size in Kozhikode. Switch from soft daylight to privacy without lifting the blind. See fitted examples from Arthouse.",
    h1: "Zebra blinds in Kozhikode",
    lead: "Two layers of striped material hang one behind the other. Line up the sheer bands and daylight comes through. Move the chain a little and the solid bands close the gaps.",
    photos: ["zebra-blind-staircase", "zebra-blind-wood-panel", "zebra-blind-white-bedroom"],
    sections: [
      { h: "One blind, three positions", p: ["Bands lined up: soft daylight and a filtered view. Bands crossed: privacy, with the room gently darkened. Rolled up: a clear window.", "You can try this in the room at the top of this page. The slider moves the back layer just as the chain does."] },
      { h: "Where it fits", p: ["Zebra blinds are slim, so they suit narrow windows, stair landings and windows between wardrobes where a curtain has nowhere to stack. Wood-look bands go well with veneer and teak. Plain white or grey bands suit study rooms and offices."] },
      { h: "Zebra or roller?", p: ["If you want to adjust the light through the day, take zebra. If you mainly want the room dark, a blackout roller blind closes more completely, because a zebra blind always has sheer bands in it."] },
    ],
    good: ["Living rooms, studies and offices", "Staircase and landing windows", "Narrow windows between panels or wardrobes", "Anyone who adjusts light through the day"],
    think: ["It dims the room but is not a full blackout", "Dust the bands lightly and regularly, since the material is not washed like a curtain"],
    faqs: [
      ["Do zebra blinds give privacy at night?", "With the solid bands closed they give good privacy. With the sheer bands open and the lights on, people can see in."],
      ["Are zebra blinds good for bedrooms?", "Yes, if you do not need full darkness. For a very dark bedroom choose a blackout curtain or roller blind, or use both together."],
      ["Is a zebra blind the same as a day and night blind?", "Yes. Zebra, day and night, and dual roller are names for the same kind of blind."],
    ],
    related: ["/blinds/roller-blinds/", "/blinds/roman-blinds/", "/curtains/sheer-curtains/"],
  },
  {
    path: "/blinds/roller-blinds/", group: "blinds", kind: "roller",
    name: "Roller blackout blinds", short: "Roller", line: "A single flat sheet that rolls out of sight. The neatest way to darken a room.",
    title: "Roller & Blackout Blinds in Kozhikode | Arthouse",
    description: "Roller blackout blinds made to size in Kozhikode for bedrooms, offices and TV rooms. Slim, easy to clean and available with a motor and remote.",
    h1: "Roller blackout blinds in Kozhikode",
    lead: "One flat sheet, one tube, and nothing else to look at. Roll it down to cut the light and up to clear the glass completely.",
    sections: [
      { h: "Why choose a roller blind", p: ["It takes almost no depth, so it works where furniture stands close to the window. The flat face holds little dust and wipes clean, which makes it practical for offices, clinics and kitchens away from the stove."] },
      { h: "Blackout material", p: ["Our roller blinds come in blackout material. For the darkest result, fit the blind outside the frame so it overlaps the wall on both sides. Inside the frame, a thin line of light at each edge is normal."] },
      { h: "Chain or motor", p: ["A side chain is simple and dependable. For tall windows, a row of office windows or a blind behind furniture, a tubular motor hidden in the roller lets you work it from a remote."] },
    ],
    good: ["Bedrooms and TV rooms", "Offices, clinics and meeting rooms", "Windows close to furniture", "Hiding behind a sheer curtain"],
    think: ["It is either down or up, with no way to tilt for part light", "Plain by design, so add a curtain if the room needs softness"],
    faqs: [
      ["Are roller blinds suitable for offices?", "Yes. They cut glare on screens, look the same across a row of windows and are easy to wipe clean."],
      ["Can one remote work several blinds?", "Remotes are available with one or two channels, so blinds can be worked separately or in pairs. Tell us how many windows you want to control."],
      ["Can I use a roller blind with a curtain?", "Yes. A blackout roller close to the glass with a sheer or main curtain in front is a popular bedroom combination."],
    ],
    related: ["/curtains/blackout-curtains/", "/blinds/zebra-blinds/", "/motorised-curtains/"],
  },
  {
    path: "/blinds/venetian-blinds/", group: "blinds", kind: "venetian",
    name: "Venetian blinds", short: "Venetian", line: "Slim slats that tilt, so you can steer the light and still let air through.",
    title: "Venetian Blinds in Kozhikode | Arthouse",
    description: "Venetian blinds made to your window size in Kozhikode for kitchens, offices and bathrooms. Tilt the slats to control light, air and privacy.",
    h1: "Venetian blinds in Kozhikode",
    lead: "Tilt the slats up and light bounces off the ceiling. Tilt them down and you can see out while the sun stays off your desk. No other blind gives such fine control.",
    sections: [
      { h: "Light, air and privacy together", p: ["Because the slats turn, you do not have to pick between open and closed. The window behind can stay open and air still moves through, which helps in a humid climate."] },
      { h: "Rooms that suit slats", p: ["Kitchens and work areas, where cloth would pick up steam and oil. Offices and shops that need less glare but not a dark room. Bathrooms and utility rooms, where a wipeable surface is easier than fabric."] },
      { h: "Keeping them clean", p: ["Close the slats and wipe across with a dry or slightly damp cloth, then turn them the other way and repeat. A quick wipe often is much easier than a big clean once a year."] },
    ],
    good: ["Kitchens and utility rooms", "Offices and shops", "Windows kept open for air", "Precise control of glare"],
    think: ["Slats collect dust and need regular wiping", "Thin lines of light remain even when shut"],
    faqs: [
      ["Which blind is best for a kitchen?", "A Venetian blind is a good choice because it wipes clean and still lets air through. Keep any blind clear of the flame."],
      ["What is the difference between Venetian and wooden blinds?", "They work the same way. Venetian blinds have slim, light slats. Wooden blinds have a timber look and more weight, and they feel more like furniture."],
      ["Can people see in through Venetian blinds?", "Not when the slats are shut or tilted upwards. When they are level, people can see in at night."],
    ],
    related: ["/blinds/wooden-blinds/", "/blinds/vertical-blinds/", "/blinds/roller-blinds/"],
  },
  {
    path: "/blinds/wooden-blinds/", group: "blinds", kind: "wooden",
    name: "Wooden blinds", short: "Wooden", line: "Warm timber slats that sit naturally beside teak doors, panels and furniture.",
    title: "Wooden Blinds in Kozhikode | Arthouse",
    description: "Wooden blinds made to size in Kozhikode. Warm timber slats with full light control for living rooms, studies and offices. See samples in Pallikandy.",
    h1: "Wooden blinds in Kozhikode",
    lead: "Kerala homes already have beautiful timber in their doors, frames and ceilings. Wooden blinds carry that same warmth across the window, with slats you can tilt to set the light.",
    sections: [
      { h: "More than a window covering", p: ["Slats with real presence throw broad bands of light and shadow, and the blind looks like part of the joinery. In a study, a reception or a living room with little decoration, it can be the feature of the wall."] },
      { h: "Matching your timber", p: ["You do not need an exact match. A shade close to the window frame looks calm and built in, while a clearly lighter or darker shade looks deliberate. A near miss is what looks wrong. Bring a photo taken in daylight, or a small offcut, when you visit."] },
      { h: "Care in a humid climate", p: ["Keep wooden blinds away from bathrooms and from windows where rain blows in. Dust with a dry, soft cloth and do not soak the slats."] },
    ],
    good: ["Living rooms and studies", "Reception areas and cabins", "Rooms with timber frames and panels", "Homes that want warmth without cloth"],
    think: ["It is the most premium blind we make, so many people choose it for one main room", "Not for wet areas", "Heavier than other blinds, so very wide windows are divided"],
    faqs: [
      ["Do wooden blinds suit Kerala's humidity?", "In dry indoor rooms, yes. Avoid bathrooms and windows that take rain, and keep the slats dry when you clean them."],
      ["How much of the window do they cover when raised?", "The slats stack at the top and stay visible. If you want a completely clear window, fit the blind above the frame."],
      ["Do wooden blinds darken a room?", "They cut a lot of light when shut, but thin lines show between the slats. Add a curtain if you need the room dark."],
    ],
    related: ["/blinds/venetian-blinds/", "/blinds/roman-blinds/", "/our-work/"],
  },
  {
    path: "/blinds/vertical-blinds/", group: "blinds", kind: "vertical",
    name: "Vertical blinds", short: "Vertical", line: "Tall hanging strips that turn and slide. Made for offices and wide glass.",
    title: "Vertical Blinds for Offices in Kozhikode | Arthouse",
    description: "Vertical blinds for offices, clinics and wide glass in Kozhikode. Turn the strips to cut glare or slide them clear. Made to your size by Arthouse.",
    h1: "Vertical blinds in Kozhikode for offices and wide glass",
    lead: "Long strips hang from a top track. Turn them to manage glare, or draw them to the side to open the whole window. It is a practical answer to a long run of glass.",
    sections: [
      { h: "Built for wide openings", p: ["Many blinds become heavy when they are wide. A vertical blind spreads its weight along the track, so one unit can cover a sliding door or a long office window and still move easily."] },
      { h: "Managing glare", p: ["Low sun comes in from the side, and upright strips are good at stopping it. Turn them away from the sun and you still get daylight and a view from the other direction."] },
      { h: "Simple upkeep", p: ["Dust the strips from top to bottom with a dry cloth. Keep the bottom clear of chairs and pots so that the strips can turn freely."] },
    ],
    good: ["Offices, banks and clinics", "Sliding doors and long windows", "Rooms with low side sun", "Open halls that need dividing light"],
    think: ["Strips can sway in a strong breeze or under a fan", "The look is more office than home"],
    faqs: [
      ["Are vertical blinds good for sliding doors?", "Yes. They draw to the side just as the door does, so you can walk through without lifting anything."],
      ["Do you fit blinds for offices in Kozhikode?", "Yes. Send us the number of windows and rough sizes, or ask for a site measurement, and we will prepare an estimate."],
      ["Vertical or roller blinds for an office?", "Choose vertical for wide glass and doors people pass through. Choose roller for ordinary windows and for rooms with a projector."],
    ],
    related: ["/blinds/roller-blinds/", "/blinds/venetian-blinds/", "/measuring-and-installation/"],
  },
  {
    path: "/motorised-curtains/", group: "service", kind: "motor",
    name: "Motorised curtains and blinds", short: "Motorised", line: "Open and close with a remote, or from a wall switch module on your WiFi.",
    title: "Motorised & Automatic Curtains in Kozhikode | Arthouse",
    description: "Motorised curtains and blinds in Kozhikode: tracks, remotes and WiFi control for pleated, ripple fold, Roman and roller styles. Plan yours with us.",
    h1: "Motorised curtains and blinds in Kozhikode",
    lead: "Some people call them automatic, remote or smart curtains. They are useful for tall windows, a window behind the bed, or a whole wall of curtains you would otherwise walk across twice a day. We supply the motor, track and remote, and fit them with the curtain.",
    sections: [
      { h: "What can be motorised", p: ["Long curtains, such as pleated and ripple fold, run on a motorised track. The motor sits at one end and draws the curtain along.", "Roman and roller blinds use a tubular motor that sits inside the top tube, out of sight."] },
      { h: "What is in the set", p: ["A motorised system has a few parts, and we list each one in your estimate:"], list: ["A curtain motor in the strength your curtain's weight needs", "A motorised track cut to length, or a tube with its fittings for a blind", "A remote with one channel, or two channels for two curtains", "An optional WiFi module that goes behind the wall switch"] },
      { h: "Plan the wiring early", p: ["The motor needs power near one end of the track. If you are building or renovating, tell your electrician before the false ceiling is closed. In a finished home we look at the nearest point when we measure and explain your options."] },
    ],
    good: ["Double height and hard to reach windows", "Wide living room curtains", "Older family members who find heavy curtains difficult", "New homes still at the wiring stage"],
    think: ["It costs more than hand operation, so many homes do it in one or two rooms", "It needs a power point near the track"],
    faqs: [
      ["Can my existing curtains be motorised?", "Sometimes. The track has to be changed, and the curtain heading must suit it. Send a photo of the top of your curtain and we will advise."],
      ["What happens in a power cut?", "The motor needs power to run. Connect the point to your inverter if you want it to work in a power cut, and ask us how the model you choose can be moved by hand."],
      ["Can I control the curtains from my phone?", "With the WiFi in-wall module, yes. It fits behind the switch and needs WiFi coverage at that spot."],
    ],
    related: ["/curtains/ripple-fold-curtains/", "/blinds/roman-blinds/", "/blinds/roller-blinds/"],
  },
];

export const byPath = (p: string) => SERVICES.find((s) => s.path === p);
export const NAMES: Record<string, string> = {
  ...Object.fromEntries(SERVICES.map((s) => [s.path, s.name])),
  "/curtains/": "Curtains", "/blinds/": "Blinds", "/curtain-fabrics/": "Curtain fabrics",
  "/measuring-and-installation/": "Measuring and installation", "/our-work/": "Our work", "/contact/": "Contact",
  "/guides/": "Guides", "/guides/curtains-or-blinds/": "Curtains or blinds?", "/guides/how-to-measure-windows/": "How to measure your windows",
  ...Object.fromEntries(TOPICS.map((t) => [t.path, t.name])),
};

export const WORK: Record<string, { alt: string; cap: string; to: string }> = {
  "blue-curtains-living-room": { alt: "Tall blue wave curtains covering a full wall beside a red patterned sofa", cap: "Blue full-wall curtain, living room", to: "/curtains/ripple-fold-curtains/" },
  "brown-curtains-sheer-bedroom": { alt: "Brown floor length curtains with a white sheer behind them under a marble-look pelmet", cap: "Brown curtain with a white sheer behind", to: "/curtains/sheer-curtains/" },
  "zebra-blind-staircase": { alt: "Wood-toned zebra blind on a tall staircase window behind a ring light", cap: "Zebra blind on a stair window", to: "/blinds/zebra-blinds/" },
  "roman-blind-bedroom": { alt: "Brown Roman blind in a timber window frame above a padded headboard", cap: "Roman blind above a headboard", to: "/blinds/roman-blinds/" },
  "bedroom-curtains-pelmet": { alt: "Bedroom with brown curtains along one wall under a pelmet and a sloping ceiling", cap: "Full-wall bedroom curtain under a pelmet", to: "/curtains/" },
  "roman-blinds-corner-windows": { alt: "Two patterned Roman blinds fitted inside dark timber frames on corner windows", cap: "A pair of Roman blinds inside timber frames", to: "/blinds/roman-blinds/" },
  "pleated-curtains-grey-bedroom": { alt: "Dark grey pleated curtains across a bedroom wall with cove lighting above", cap: "Dark grey pleated curtain, bedroom", to: "/curtains/pleated-curtains/" },
  "curtains-dressing-mirror": { alt: "Brown curtains beside a lit half-round dressing mirror", cap: "Curtains beside a lit dressing mirror", to: "/curtains/" },
  "zebra-blind-wood-panel": { alt: "Wood-toned zebra blind fitted between timber wall panels", cap: "Zebra blind between timber panels", to: "/blinds/zebra-blinds/" },
  "zebra-blind-white-bedroom": { alt: "White zebra blind in a timber frame beside a dark wardrobe", cap: "White zebra blind beside a wardrobe", to: "/blinds/zebra-blinds/" },
  "closed-curtains-pelmet": { alt: "Brown curtains fully closed across a bedroom wall", cap: "The same bedroom with the curtains closed", to: "/curtains/" },
};
