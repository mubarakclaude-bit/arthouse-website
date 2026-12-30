/** Pages that answer what people ask before they buy. Paragraphs may hold links. Prices in rupees are left out until the shop confirms them. */
export type Topic = {
  path: string; name: string; card: string; guide: boolean; title: string; description: string; h1: string; intro: string; photo?: string;
  sections: { id?: string; h: string; p: string[]; list?: string[] }[]; faqs: [string, string][]; related: string[];
};
const a = (to: string, text: string) => `<a href="${to}">${text}</a>`;

export const TOPICS: Topic[] = [
  {
    path: "/curtain-and-blind-prices/", name: "Curtain and blind prices", guide: false, photo: "pleated-curtains-grey-bedroom",
    card: "How a curtain or blind is priced, what makes it cost more, and how to keep the bill down.",
    title: "Curtain & Blind Prices in Kozhikode, Explained | Arthouse",
    description: "How curtain and blind prices are worked out in Kozhikode (Calicut): running foot, cloth by the metre, square foot, tracks, motors and fitting.",
    h1: "Curtain and blind prices in Kozhikode, explained",
    intro: "Two shops can quote very different prices for the same window. Usually they are not quoting the same thing. Here is how to read an estimate, and what changes the final amount.",
    sections: [
      { h: "How a curtain is priced", p: ["A stitched curtain has three parts, and each one is counted in its own way."], list: ["<strong>Making:</strong> by the running foot, which means each foot of width along the track", "<strong>Cloth:</strong> by the metre, and this depends on the height of the window and how full the folds are", "<strong>Track or rod, and fitting:</strong> listed on their own lines"] },
      { h: "How a blind is priced", p: ["Blinds are priced by the square foot. Multiply the width by the height in feet. A window 5 feet wide and 4 feet high is 20 square feet.", `This is the same for ${a("/blinds/roller-blinds/", "roller")}, ${a("/blinds/zebra-blinds/", "zebra")}, ${a("/blinds/venetian-blinds/", "Venetian")} and other blinds. The rate for each square foot changes with the type and the material.`] },
      { h: "A worked example", p: ["Take a bedroom window that is 5 feet wide. The curtain should run past the frame, say 6 inches on each side, so the track is 6 feet long. That is 6 running feet of making.", "The cloth is much wider than the track, because folds need extra cloth. As a common guide, allow about twice the track width for a normal curtain and more for a rich, full one. This is why the cloth you pick changes the total more than anything else."] },
      { h: "What makes the price go up", p: [], list: ["Heavier cloth such as velvet or pure blackout", "A lining, or a second sheer curtain behind the first", "Very tall windows, which need more cloth and a ladder or scaffold", "A motor, remote and power point", "Stainless steel fittings in place of aluminium"] },
      { h: "How to spend less without regret", p: [], list: ["Put the good cloth in the living room and simpler cloth in the other rooms", `Choose ${a("/curtains/eyelet-curtains/", "eyelet curtains")} where a visible rod looks right`, `Use dimout in place of ${a("/curtains/blackout-curtains/", "full blackout")} if you do not sleep in the day`, `Use a slim blind on small windows, and keep curtains for the large ones`, "Do the whole house in one visit, so that measuring and fitting are planned together"] },
      { h: "Comparing two estimates", p: ["Check that both include the same things: cloth quality, lining, track, fitting, and the width of the finished curtain. A low price for each foot can hide thin cloth, few folds or a track that is charged later."] },
    ],
    faqs: [
      ["What is a running foot?", "It is one foot of length along the track or rod. A curtain on a 6 foot track is 6 running feet, whatever its height."],
      ["Can I get a price on WhatsApp?", "Yes. Send a photo of each window with its rough width and height, and say which style you like. We will reply with an estimate. The final amount follows the exact sizes we take at site."],
      ["Are stitched curtains costlier than readymade ones?", "Often, yes. A readymade curtain comes in fixed sizes, so it can end up short, thin or too wide. A stitched one is made for that window, in the cloth and fullness you choose."],
    ],
    related: ["/curtain-stitching/", "/guides/how-to-measure-windows/", "/curtain-fabrics/"],
  },
  {
    path: "/curtain-stitching/", name: "Curtain stitching", guide: false, photo: "closed-curtains-pelmet",
    card: "What good stitching looks like, and how a curtain goes from cloth to window.",
    title: "Curtain Stitching in Kozhikode (Calicut) | Arthouse",
    description: "Curtain stitching in Kozhikode (Calicut): pleated, ripple fold, eyelet, sheer and blackout curtains stitched to your window size, then fitted at home.",
    h1: "Curtain stitching in Kozhikode, for your exact window",
    intro: "A readymade curtain is made for an average window. Yours is not average. We measure it, stitch the curtain to that size and fit it at your place.",
    sections: [
      { h: "What we stitch", p: [`${a("/curtains/pleated-curtains/", "Pleated")}, ${a("/curtains/ripple-fold-curtains/", "ripple fold")}, ${a("/curtains/eyelet-curtains/", "eyelet")}, ${a("/curtains/sheer-curtains/", "sheer")} and ${a("/curtains/blackout-curtains/", "blackout curtains")}, for windows and doors. We also make ${a("/blinds/roman-blinds/", "Roman blinds")} from curtain cloth, so a blind and a curtain in one room can match.`] },
      { h: "Stitched or readymade?", p: ["Readymade curtains are quick, and fine for a room you will change soon. They come in set lengths, so on many windows they stop short of the floor or drag on it.", "Stitched curtains cost more thought at the start. In return you get the right length, enough folds, and a heading that suits your track."] },
      { h: "Five signs of good stitching", p: [], list: ["The bottom hem is straight and stays level across the full width", "Patterns line up where two pieces of cloth join", "Side edges hang flat and do not curl", "The folds are even from one end to the other", "Both halves meet in the middle with no gap"] },
      { h: "How an order moves", p: [`You choose a style and look at cloth in the shop. We ${a("/measuring-and-installation/", "measure at site")}, give you an estimate with every item listed, stitch the curtains and come to fit them. If you have a date to meet, such as a housewarming or a wedding, say so in your first message.`] },
      { h: "Doors, arches and odd shapes", p: ["Door curtains need a height that clears the floor and a rod that does not block the door. Arched and corner windows need a plan before any cloth is cut. Send a photo that shows the whole wall, not just the glass."] },
    ],
    faqs: [
      ["Can you stitch curtains from cloth I already have?", "Ask us first, with a photo of the cloth and its length and width. Some cloth is too stiff, too thin or too short for a curtain, and it is better to know before you plan around it."],
      ["Can old curtains be altered for a new house?", "Sometimes. It depends on the length, the width and the condition of the cloth. Send a photo and the new window size, and we will tell you if it is worth doing."],
      ["How long does stitching take?", "It depends on the number of windows, the cloth and the work already booked. We give you a day when you confirm the order."],
    ],
    related: ["/curtains/", "/curtain-fabrics/", "/curtain-and-blind-prices/"],
  },
  {
    path: "/guides/window-problems/", name: "Window problems, solved", guide: true,
    card: "Hot rooms, nosy views, rain, glare, babies, corners and stairs. Find your problem and what to hang.",
    title: "Which Curtain or Blind for Your Window Problem? | Arthouse",
    description: "Hot west-facing room, neighbours looking in, monsoon rain, screen glare, a sleeping baby or an odd corner window? Find what to hang for each problem.",
    h1: "Tell us the problem, not the product",
    intro: "Most people do not start by looking for a zebra blind. They start with a room that is too hot, too bright or too open to the road. Find your situation below.",
    sections: [
      { id: "hot-room", h: "The bedroom is hot every evening", p: [`A west window takes sun until it sets. Close a ${a("/curtains/blackout-curtains/", "lined or blackout curtain")} before the sun reaches the glass, not after the room has heated up. Where space is short, use a ${a("/blinds/roller-blinds/", "blackout roller blind")}.`] },
      { id: "privacy", h: "People can see in from the road or the next house", p: [`For the day, a ${a("/curtains/sheer-curtains/", "sheer curtain")} is enough. At night, with lights on, a sheer hides very little, so add a main curtain. A ${a("/blinds/zebra-blinds/", "zebra blind")} does both jobs on a small window.`] },
      { id: "sleep", h: "A baby, a night shift or a light sleeper", p: ["Choose pure blackout cloth, on a ceiling track, from wall to wall and down to the floor. Most of the light that wakes people comes in at the edges, not through the cloth. In a child's room, keep blind cords and chains high and out of reach, or ask for a motor."] },
      { id: "rain", h: "Rain comes into the balcony or sit-out", p: [`Cloth will stay wet and stain. A ${a("/curtains/pvc-outdoor-curtains/", "PVC outdoor curtain")} closes the open side and wipes dry.`] },
      { id: "glare", h: "Glare on the TV or computer", p: [`Slats let you turn the sun away without losing the daylight. Use ${a("/blinds/venetian-blinds/", "Venetian blinds")} at a desk and ${a("/blinds/vertical-blinds/", "vertical blinds")} on wide glass.`] },
      { id: "kitchen", h: "The kitchen window gets oily", p: ["Keep cloth out of it. A blind with wipeable slats is easier to live with. Fit it well away from the flame."] },
      { id: "bed-window", h: "The bed or a table stands against the window", p: [`A long curtain gets trapped behind furniture. A ${a("/blinds/roman-blinds/", "Roman blind")} lifts straight up and keeps the look of cloth.`] },
      { id: "corner", h: "Corner, bay or arched windows", p: ["For a corner, two blinds or two curtains that meet are neater than one long piece. For a bay, the track has to bend or be split. For an arch, a straight track above the curve is the simple answer. All three need measuring at site."] },
      { id: "tall", h: "Stairs, double height and windows out of reach", p: [`Once it is up there, nobody wants to climb to close it. This is where a ${a("/motorised-curtains/", "motor and remote")} earns its cost. Plan the power point early.`] },
      { id: "sliding", h: "A sliding door you use all day", p: [`Curtains should clear the door fully when open. ${a("/curtains/ripple-fold-curtains/", "Ripple fold")} stacks into little space, and vertical blinds slide clear too.`] },
      { id: "sea", h: "A house close to the sea", p: ["Salt air is hard on metal. Ask for stainless steel fittings, and open the curtains often so that air moves through the folds."] },
      { id: "rented", h: "A rented flat", p: [`Ask the owner before you drill. ${a("/curtains/eyelet-curtains/", "Eyelet curtains")} on a rod are easy to take down and carry to the next house, as long as the new windows are a similar height.`] },
      { id: "work", h: "An office, clinic or shop", p: ["Choose one type and one colour for the whole row of windows, so the building looks tidy from outside. Roller and vertical blinds wipe clean and need little care."] },
      { id: "older", h: "Parents who find heavy curtains hard to pull", p: ["A smooth track helps more than people expect. Light cloth, a pull rod or a motor with a remote makes it easier still."] },
    ],
    faqs: [
      ["Do curtains keep mosquitoes out?", "No. A sheer or net curtain leaves gaps at the sides and bottom. For mosquitoes you need a fitted mesh on the window. A curtain can hang in front of it."],
      ["My problem is not on this list. What should I do?", "Send a photo of the window on WhatsApp and say what bothers you about it. A photo from inside the room, showing the whole wall, helps the most."],
    ],
    related: ["/guides/curtains-or-blinds/", "/guides/new-house-curtains/", "/guides/curtain-care-kerala/", "/curtain-and-blind-prices/"],
  },
  {
    path: "/guides/new-house-curtains/", name: "Curtains for a new house", guide: true,
    card: "What to decide at the wiring, ceiling and painting stage, before it gets costly to change.",
    title: "Curtains for a New House in Kerala: What to Plan | Arthouse",
    description: "Building or renovating in Kerala? What to decide about curtains before the wiring, false ceiling and painting, and what to order for housewarming day.",
    h1: "Curtains for a new house: what to plan, and when",
    intro: "Curtains go up last, but the best ones are planned early. A power point or a ceiling recess is easy to add while the house is being built, and messy to add after painting.",
    sections: [
      { h: "Before the wiring is closed", p: [`Decide which windows may get a ${a("/motorised-curtains/", "motorised curtain")}, now or later. Each motor needs power near one end of the track. Good places are tall living room windows, stair windows and the main bedroom.`] },
      { h: "Before the false ceiling", p: ["If you want the track hidden, ask for a recess along the window wall. It must be deep enough for the number of curtains you plan: one track for a single curtain, two for a sheer and a main curtain. Tell your ceiling contractor to leave solid support where the track will be fixed."] },
      { h: "When you choose the windows", p: [`Check which way the shutters open. Windows that open inwards can hit a blind or a curtain. If you like the look of the timber frame, leave enough depth for a ${a("/blinds/roman-blinds/", "blind inside the frame")}.`] },
      { h: "After painting and flooring", p: [`Now the exact sizes can be taken, because the floor and the walls are final. Before this, use ${a("/guides/how-to-measure-windows/", "rough sizes")} only for a budget.`] },
      { h: "If housewarming day is close", p: ["Do the rooms that guests see and the rooms you will sleep in first."], list: ["Living and dining room windows", "Bedrooms, for privacy on the first night", "Windows that face the road", "Kitchen, stairs and the rest later"] },
      { h: "Working with your architect or interior designer", p: ["Share the window list, the ceiling drawing and the wall colours early. Track positions and recess depths are easier to agree on paper than on a finished ceiling."] },
    ],
    faqs: [
      ["When should I order curtains for a new house?", "Talk to us before the false ceiling. Place the order once painting and flooring are finished and exact sizes can be taken."],
      ["Should every room have the same curtains?", "No. Keep one family of colours so the house feels connected, and let each room have the style it needs. Bedrooms need darkness, and living rooms need daylight."],
      ["Can I add motors later?", "Often, yes, if there is a power point near the track. That is why it is worth adding the point now, even if you do not buy the motor."],
    ],
    related: ["/measuring-and-installation/", "/guides/window-problems/", "/motorised-curtains/"],
  },
  {
    path: "/guides/curtain-care-kerala/", name: "Washing and monsoon care", guide: true,
    card: "How to wash curtains, stop damp and mould in the monsoon, and clean each kind of blind.",
    title: "Washing Curtains & Stopping Monsoon Mould | Arthouse",
    description: "How to wash curtains and clean blinds in a Kerala home, how to stop black mould spots in the monsoon, and which curtains should only be dry cleaned.",
    h1: "Washing curtains and keeping mould away in the monsoon",
    intro: "Dust from the road, salt from the sea and months of damp air are hard on cloth. A few small habits keep curtains fresh for much longer.",
    sections: [
      { h: "Stopping mould in the monsoon", p: ["Mould grows where damp air sits still against cloth. Moving air matters more than any spray."], list: ["Open the curtains fully every day, so the folds can dry", "Run the fan with the windows open on dry days", "Keep the hem just clear of a floor that gets wet", "Never fold or pack a curtain that is even slightly damp", "Fix a leaking window frame before you change the curtain"] },
      { h: "If black spots have already started", p: ["Take the curtain down and brush it outdoors, away from people with asthma. Wash it as its label allows, and dry it completely in the open. Old stains may not come out fully, and bleach can ruin coloured cloth, so test a hidden corner first."] },
      { h: "Washing at home", p: [], list: ["Shake out the dust first", "Remove hooks, and check whether the rings are safe to wash", "Use cool water, mild soap and a gentle cycle", "Do not wring. Hang it up while slightly damp so its own weight pulls out the creases, with the windows open", "Wash both halves together so they fade evenly"] },
      { h: "What to dry clean", p: [`Velvet, lined curtains and many blackout cloths can shrink or lose their coating in water. If you are not sure about a cloth from our shop, ask us before you wash it. See ${a("/curtain-fabrics/", "the kinds of cloth")}.`] },
      { h: "Cleaning blinds", p: [`Dust ${a("/blinds/zebra-blinds/", "zebra")} and ${a("/blinds/roller-blinds/", "roller blinds")} with a soft dry cloth. Close ${a("/blinds/venetian-blinds/", "Venetian")} slats, wipe across, turn them over and repeat. Keep water away from ${a("/blinds/wooden-blinds/", "wooden blinds")}. Wipe ${a("/curtains/pvc-outdoor-curtains/", "PVC curtains")} with mild soap and let them dry before rolling.`] },
    ],
    faqs: [
      ["How often should curtains be washed?", "Two or three times a year is enough for most rooms. Wash more often beside a busy road, or if someone at home has a dust allergy. A light vacuum each month helps."],
      ["Will curtains shrink when washed?", "Cotton and linen can, a little. Use cool water, and ask about shrinkage when you choose the cloth so it can be allowed for."],
      ["Which curtain is easiest to keep clean?", "Eyelet curtains in a washable cloth, because they slide off the rod with no hooks to remove."],
    ],
    related: ["/curtain-fabrics/", "/curtains/eyelet-curtains/", "/guides/window-problems/"],
  },
];
