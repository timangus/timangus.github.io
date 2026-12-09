---
layout: post
title:  "Rescuing my First Guitar"
share-description: "Refretting and repainting my first electric guitar, with the assistance of various 3D printed tools"
date:   2026-12-10 12:00:00 +0100
cover-img: "/assets/guitar/westbury-fret-slots-cut-2.jpg"
tags: guitar woodwork 3dprinting
---
Aged 10 or so, I began to learn to play the acoustic guitar, initially through a course run by my primary school. A few years later (1995-ish?), pubescent me decided it would be an awfully good idea to get myself an electric guitar too. I thus embarked on a parental persuasion campaign which, as I recall, was met with surprisingly little resistance. Thanks to a family friend who co-owned and ran a music shop, I acquired myself a (very) second hand [Westbury Standard](https://www.youtube.com/watch?v=BvLijDXAyV4) and a small 50W amp for, if I remember correctly, something like £100-150. It's roughly the same age as I am, and even at that time, when it was still relatively young, it had evidently had quite a hard life. The pickups had strange wear patterns on the plastics, there were a fair few bruises to the finish and the wood, but most obviously of all, the frets were very worn out. Nevertheless, all things considered it played pretty well and anyway, given at that point it was the only electric guitar I had ever touched, I didn't really know the difference.

I noodled about on it for a few months, made myself look effortlessly cool, attracted girls; all the usual teenage electric guitar player things. Then one day, having left it resting on a sideboard, my foot caught the still attached cable and I inadvertently pulled it onto the floor, cracking the back of the neck approximately under the first fret. I was devastated. I showed it to my dad and, following a bit of advice from the music shop whence it came, we fixed it by prising the crack open and filling it with warm epoxy glue, before clamping it shut. As effective a repair as it turned out to be, it was not an aesthetic one.

![Neck Break Repair](/assets/guitar/westbury-neck-repair.jpg)

I can't remember if I attempted to refinish it at all, but I do remember that it was obvious it had been broken at some point, and this annoyed me whenever I played it. I'm not sure, but the whole incident may have been the impetus for me to eventually [make my own guitar]({% post_url 1998-01-01-guitar %}). Certainly, after I had the new instrument I barely touched the Westbury. At some point, probably about a quarter of a century ago (gulp), I decided I should probably refurbish it. The initial plan was to at least refret it, because it really, really needed doing, the frets being comically flat -- I can't imagine how much it must have been played in order to get into this state. It's quite hard to capture just how flat they were; suffice it to say, very flat -- maybe 0.7mm tall, if that.

{% include carousel.html images="
/assets/guitar/westbury-flat-old-frets-1.jpg | An Old Fret
/assets/guitar/westbury-flat-old-frets-2.jpg | An Old Fret Alternative Angle
" %}

I pulled them all out of the fretboard, and attempted to hammer some new ones in, but sadly the slots were too wide and the (presumably) rosewood so dry and crusty that it wouldn't take them. At the same time I resolved to properly cover up the neck repair, so I removed the paint in that area, but one thing led to another and I fully stripped it. I wasn't sure what to do about the wide fret slots so it just sat there. For a while...

## Stabilising the Fretboard and Recutting the Fret Slots

Twenty or more years passed, and faced with the alternative of putting it in the bin, I thought I should have another crack at it. Top of the list was sorting out the fretboard. The internet is now awash with information and advice on how to accomplish just about anything, so after some consultation I learned that the fret slots could be filled with superglue and subsequently recut. So that's what I did. Actually, I did more than that: in addition to filling the slots, I basically coated the whole face of the fretboard. The particular cyanoacrylate I used was most inviscid, easily wicking into cracks and imperfections, stabilising the wood. Technically, I think this now qualifies the fretboard as being a composite material? Anyway, it took quite a few rounds to get a consistent surface, but eventually I carefully sanded it all back to a glossy finish. Having made it flat, I now needed a method to recut the slots. Inevitably, I turned to 3D printing, designing a jig that could be fixed to the neck, providing guide slots in which the fret saw could run. I've put the jig on [Printables](https://www.printables.com/model/1949217-jig-for-recutting-fret-slots-on-a-guitar-neck) in case it's useful to others. It's parametrically driven so in theory it can be customised to just about any configuration you can think of. It does of course need a large printer to print -- I farmed it out because mine isn't big enough.

{% include carousel.html images="
/assets/guitar/westbury-fret-slot-jig.jpg | Fret Slot Jig
/assets/guitar/westbury-fret-slot-jig-front.jpg | Fret Slot Jig On Guitar, Front
/assets/guitar/westbury-fret-slot-jig-rear.jpg | Fret Slot Jig On Guitar, Rear
/assets/guitar/westbury-fret-saw.jpg | Cutting Fret Slots
/assets/guitar/westbury-fret-slots-cut-1.jpg | Fret Slots Cut
/assets/guitar/westbury-fret-slots-cut-2.jpg | Fret Slots Cut Jig Removed
" %}

At this point I discovered that while using superglue to harden the fretboard definitely has an inherent upside, it also makes it quite difficult to cut into. I found that frequently lubricating the saw with paraffin wax from a tea light helped quite a lot. Nevertheless I persevered and eventually got all 22 done, some of which sat hilariously far from their original locations. I don't recall the intonation of the instrument with the original frets being that bad. I guess this goes to show that unless you're afflicted with perfect pitch, precise fret slot location is perhaps less crucial than we might intuitively believe it to be.

## Trimming Fret Tangs

I'm not sure if there's a name for it, but the original finish on the neck had colour on the back of the neck, up to the base of the fretboard, with the side of the fretboard itself being clear coated. As such, the frets had their tangs trimmed back to avoid them being visible. There is of course a specific tool for this, sensibly called a "fret tang nipper". Doing the bare minimum of research, I quickly ascertained that these tools are basically not worth owning unless you buy a good one, and given I was nominally only ever going to need it for one guitar, that seemed like something of an extravagance. So, I fell back on my default problem-solving machine. Yup, you've guessed it, I designed a (mostly) 3D printed tool. Rather than cutting/shearing the fret tangs, I wondered if it might be possible to machine them. Now obviously I'm not about to do 22 setups in a milling machine -- I'd rather just buy the expensive tool than waste my time with that. I wondered though, instead of bringing the end mill to the fret, maybe I could bring the fret to the end mill?

To that end, I designed an add-on for a Dremel style tool. These use ⅛ᵗʰ inch tooling, easily wide enough to take the tang off a fret. It's complicated to explain how it works, so here's a video to give you an idea:

<iframe style="width: 100%; aspect-ratio: 16 / 9" src="https://www.youtube.com/embed/fB3JKEVw5Kk" title="YouTube video player" frameborder="0" allowfullscreen></iframe>

Basically it allows for the end mill to be positioned so that frets can be fed in from the front through a channel, where they're held down by a roller so that just the tang is removed. It's on [Printables](https://www.printables.com/model/1949315-fret-tang-removernipper-for-dremel) if you want to give it a try. It does need a few bits of specific hardware beyond what you can print, for what it's worth. Also note that I'm using normal nickel silver frets, so your mileage may vary with stainless steel.

{% include carousel.html images="
/assets/guitar/westbury-fret-tang-remover-1.jpg | Fret Tang Remover In Use
/assets/guitar/westbury-fret-tang-remover-2.jpg | Fret Tang Remover
/assets/guitar/westbury-fret-tang-removed.jpg | Trimmed Fret
" %}

## Pressing the Frets In

Getting the frets into the neck was *mostly* straightforward, using my arbor press combined with a commercial aluminium fret caul and a custom 3D printed holder for it.

{% include carousel.html images="
/assets/guitar/westbury-arbor-press.jpg | Arbor Press
/assets/guitar/westbury-arbor-press-closeup.jpg | Arbor Press Close-up
/assets/guitar/westbury-frets-installed.jpg | Frets Installed
/assets/guitar/westbury-fret-ends.jpg | Fret Ends Dressed
/assets/guitar/westbury-shaping-frets.jpg | Frets Partially Shaped
" %}

I say "mostly" because it required a fair bit more pressure than I was comfortable with, and when the frets did go in, it wasn't gradual and controlled like you might expect, but sudden with an accompanying loud cracking sound -- quite alarming. Some gentle taps with a hammer were required in a few cases to get them properly seated, but I got there in the end. Thereafter the frets were dressed, flatted, filed, crowned etc., as normal.

## Reshaping the Headstock

I never really liked the shape of the stock headstock on the guitar: it's way too long and has a really awkward profile. I suspect this is sacrilege for vintage guitar purists, but I decided to reprofile it to something more to my liking. (In my defence, the guitar is already broken, so it's not very pure to begin with.) Spending an *embarrassingly* long time with paper templates and digital photo manipulation, I eventually settled on making it overall somewhat shorter, with two horns rather than the original moustache style. I made a little routing guide for it, and set to work.

{% include carousel.html images="
/assets/guitar/westbury-headstock-reshape-1.jpg | Headstock Router Guide
/assets/guitar/westbury-headstock-reshape-2.jpg | Headstock Post Routing 1
/assets/guitar/westbury-headstock-reshape-3.jpg | Headstock Post Routing 2
/assets/guitar/westbury-headstock-reshape-4.jpg | Headstock With Guide Removed
" %}

Definitely an improvement, if you ask me.

## Painting and Polishing

With the fretboard refretted, the headstock reprofiled, and all the bruises and scratches repaired or filled, it was time to paint. I do own a compressor but it lives in my garage, which for various reasons is not really conducive as an environment for spray painting. The only alternative was rattle cans and my small workshop, which is also not ideal, but it's at least a more controlled environment given it a) is inside and b) has an electric heater.

{% include carousel.html images="
/assets/guitar/westbury-makeshift-spray-booth.jpg | The Makeshift Spray Booth
/assets/guitar/westbury-unpainted.jpg | Unpainted
" %}

The hazy white sheen you see on the wood is grain filler, designed to provide a flat surface for the paint to bind to.

{% include carousel.html images="
/assets/guitar/westbury-grain-filler-1.jpg | Unpainted and Masked Closeup
/assets/guitar/westbury-grain-filler-2.jpg | Unpainted and Masked Closeup
/assets/guitar/westbury-grain-filler-3.jpg | Unpainted and Masked Closeup
" %}

Unfortunately I clearly didn't do a very good job of applying it. As soon as I sprayed the initial basecoat, lots of the grain started to show through. Never mind, I thought, I'll just have to use a few more coats to get it flat.

{% include carousel.html images="
/assets/guitar/westbury-primer-1.jpg | Primed
/assets/guitar/westbury-primer-2.jpg | Primed
" %}

What I didn't realise, however, was quite how many coats it would require. It went on and on and on, then I sanded it back ...and it needed more. Something something, sunk cost fallacy. Seemingly most of the paint ended up on the floor, and every other exposed surface in my workshop, for that matter. Spray cans are not very cost-effective.

{% include carousel.html images="
/assets/guitar/westbury-base-colour-1.jpg | Base Colour
/assets/guitar/westbury-base-colour-2.jpg | Base Colour
/assets/guitar/westbury-base-colour-3.jpg | Base Colour
/assets/guitar/westbury-wasted-paint.jpg | Wasted Paint
" %}

Anyway, then I needed to remask just the front of the fretboard, and spray the clear coat. I'll spare you more pictures of this -- it all looks the same. After that was done I did nothing for the next couple of months, giving the paint a chance to harden up before sanding and polishing. To be honest, this was a welcome break. My perfectionism combined with my lack of patience makes for a poor mindset when it comes to painting. It's so tedious. However, on the tedium scale, it pales in comparison to the process of paint finishing. So much rubbing. So slow. So boring. Such sore shoulders.

{% include carousel.html images="
/assets/guitar/westbury-sanding-body.jpg | Partially Sanded Body
/assets/guitar/westbury-sanding-headstock.jpg | Partially Sanded Headstock
/assets/guitar/westbury-partial-back-polish.jpg | Partially Polished Back
" %}

Eventually I relented and bought myself a cheap machine polisher, something I should have done a long time ago. They're quite good really, and speed things up immensely.

{% include carousel.html images="
/assets/guitar/westbury-machine-polisher.jpg | Machine Polisher
/assets/guitar/westbury-back-fully-polished.jpg | Fully Polished Back
/assets/guitar/westbury-reflection.jpg | It'sa Me!
" %}

## Refitting the Hardware

With the guitar finished, in the painting sense, all that remained was to reinstall the original hardware. First though, I decided to line all the cavities with grounded copper tape, effectively creating a Faraday cage around the electrical components, in theory making the guitar less susceptible to electromagnetic/radio interference.

{% include carousel.html images="
/assets/guitar/westbury-line-cavities.jpg | Lining the Cavities with Copper Tape
/assets/guitar/westbury-installing-hardware.jpg | Installing Hardware
" %}

I also made a quick tool to keep the tailpiece studs straight while being pressed in, so that the screwdriver slots are aligned. A surprisingly large fraction of high-end guitars with this style of bridge have the slots in random orientations. Once you see it, you can't unsee it, I'm sorry. I've never really understood this: so much time, money, and energy spent lovingly hand-crafting these objects, only to haphazardly insert the studs in whatever state they happen to be in. Maybe it's just me that gets upset by that kind of thing.

## Cutting a New Nut

With the original (very flat) frets gone, the existing nut's slots were now way too low, so I needed to make a new one. Rather than use a traditional bone blank, I opted for a TUSQ™ one. TUSQ is a polymer-based vegan/organic/petroleum-free substitute material. I don't particularly care about that, but it does have the advantage of not smelling like Satan's anus when worked -- something that can't be said for bone. Honestly, it's absolutely foul. Anyway, after 3D printing some prototypes (that work surprisingly well in their own right), I used the half pencil trick to mark it out, and filed it to the correct shape. To fashion a half pencil I made a little jig for an IKEA pencil. Like the other thingamajigs, you can get it on [Printables](https://www.printables.com/model/1930479-jig-for-halving-an-ikea-pencil).

{% include carousel.html images="
/assets/guitar/westbury-markedup-nut.jpg | Marked Up Nut
/assets/guitar/westbury-3dprinted-nut.jpg | Prototyping the Nut Shape
/assets/guitar/westbury-half-pencil-trick.jpg | Making a Guideline Using a Half Pencil
/assets/guitar/westbury-half-pencil-jig-1.jpg | Jig for Making a Half Pencil
/assets/guitar/westbury-half-pencil-jig-2.jpg | Jig for Making a Half Pencil
/assets/guitar/westbury-half-pencil-jig-3.jpg | Jig for Making a Half Pencil
" %}

## Back From the Dead

Back in one piece and fully assembled, how does it play? Quite well, honestly. The action is pleasingly low and the neck needs very little truss rod tension. Maybe this was the case before, I can't remember, but it does occur to me that the face of the polymer infused fretboard will probably tend to resist compression more than plain wood would, so maybe that has stiffened it up..? Speaking of which, if I were to do it all again, I might have skipped that particular experiment. It definitely stabilised the wood, but it made fretting it a stressful experience. Perhaps the same thing could have been achieved with a medium-hard setting epoxy resin instead. Besides that, I probably should have taken another few millimetres off the headstock; it's still too long to my eye, though much improved. Also, I absolutely would not have used nitrocellulose paint. I sort of assumed that's what it would have had originally so just went with it, but polyurethane paint would have been better, in retrospect. Nitrocellulose is such finicky stuff, and takes so long to harden and needs so many coats. Months later, it's still sinking into cracks in places. I'll probably give it a year or so to settle and see if they'll sand/polish out. It was all worth doing though. When all is said and done, it's nice to have it back again.

![The Refurbishment Complete](/assets/guitar/westbury-complete.jpg)
