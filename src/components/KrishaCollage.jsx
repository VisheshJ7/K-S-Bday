import useReveal from '../hooks/useReveal.js'

// Updated Krisha solo photos — 9 selected from the new set
const photos = [
    { src: '/photos/krisha/c31745be-3e69-4c66-885d-4895c6c589c1.jpg', rot: '-2deg' },
    { src: '/photos/krisha/c910af00-32e6-457d-b167-33de856a9c8c.jpg', rot: '1.5deg' },
    { src: '/photos/krisha/36341623-2a31-4ea6-8be1-faef04344378.jpg', rot: '-1deg' },
    { src: '/photos/krisha/IMG_0635.JPG', rot: '2deg' },
    { src: '/photos/krisha/3CD42E37-5943-4FDD-8F9A-389EF60F6611_Original.JPG', rot: '-1.5deg' },
    { src: '/photos/krisha/IMG_0892.JPG', rot: '1deg' },
    { src: '/photos/krisha/093329f7-bce6-4fea-9186-777c11ab0a07.jpg', rot: '-0.5deg' },
    { src: '/photos/krisha/c19d1554-0fb4-4733-88b1-0dfbbb6db109.jpg', rot: '2.5deg' },
    { src: '/photos/krisha/20251018_221708_514.jpg', rot: '-2deg' },
]

export default function KrishaCollage() {
    const r1 = useReveal()
    const r2 = useReveal()
    const r3 = useReveal()

    return (
        <section className="collage-section">
            <div className="collage-inner">
                <p className="collage-label">She has always been this</p>

                {/* Row 1: featured + 2 stacked */}
                <div ref={r1} className="reveal" style={{ marginBottom: '12px' }}>
                    <div className="collage-grid featured">
                        <div className="collage-img" style={{ aspectRatio: '4/5' }}>
                            <img src={photos[0].src} alt="Krisha" />
                        </div>
                        <div className="collage-right">
                            <div className="collage-img" style={{ aspectRatio: '1' }}>
                                <img src={photos[1].src} alt="Krisha" />
                            </div>
                            <div className="collage-img" style={{ aspectRatio: '1' }}>
                                <img src={photos[2].src} alt="Krisha" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 2: three columns with offset */}
                <div ref={r2} className="reveal" style={{ marginBottom: '12px' }}>
                    <div className="collage-grid three-col">
                        {[photos[3], photos[4], photos[5]].map((p, i) => (
                            <div key={i} className="collage-img" style={{ aspectRatio: '4/5' }}>
                                <img src={p.src} alt="Krisha" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Row 3: polaroid trio */}
                <div ref={r3} className="reveal">
                    <div className="collage-grid polaroid-row">
                        {[photos[6], photos[7], photos[8]].map((p, i) => (
                            <div key={i} className="polaroid" style={{ '--rot': p.rot }}>
                                <img src={p.src} alt="Krisha" />
                            </div>
                        ))}
                    </div>
                </div>

                <p className="collage-caption">
                    "There is a version of you in every one of these photos that is so effortlessly, unapologetically herself. I hope you see what everyone else sees when they look at you."
                </p>
            </div>
        </section>
    )
}
