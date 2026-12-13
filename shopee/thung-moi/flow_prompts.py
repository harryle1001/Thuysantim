from ghep_thung import SP
CANH = {
 'men': 'on a warm rustic wooden farm table. Around them: small piles of golden shrimp feed pellets, a wooden scoop of pellets, a few fresh raw whole shrimp on a green banana leaf, fresh leaves. Background soft warm peach and rose bokeh, morning sunlight from the left, a few small yellow apricot blossoms out of focus in a top corner',
 'visinh': 'on a round natural grey stone podium at the edge of a clear clean shrimp pond at sunrise. Behind: calm clear green-teal pond water with soft mist, a paddle-wheel aerator far in the background softly blurred, gentle golden sunrise light, small bubbles and water droplets glittering, fresh green leaves at the base',
 'nuoc': 'on a round glossy white podium standing in shallow crystal-clear blue water. Dynamic clean water splash and ripples around the podium base, bright aqua and deep blue gradient background with soft caustic light patterns, fresh and clean feeling, a few water droplets in the air',
 'khoang': 'on a round white marble podium with thin gold rim. Around the base: clusters of white and pale gold mineral crystals and a few crushed seashells, warm champagne-gold background with soft glowing bokeh and gentle light rays from above, premium elegant mood',
 'gan': 'on a round warm wooden podium. Around the base: fresh green herbs, a small bowl of herbal leaves, slices of fresh ginger and turmeric, a few raw shrimp on a leaf. Background warm amber-orange sunset bokeh with soft golden light, natural healthy mood',
}
def prompt(ma):
    ten, qc, sl, dv, nhom = SP[ma][:5]
    vat = 'bag' if dv.upper().startswith('G') else 'bottle'
    return (f'Square 1:1 premium commercial product photo. Use the attached product {vat} EXACTLY as it is (same label, same text, same colors, same shape and cap; do not redraw, translate or change any text). '
            f'Show THREE identical copies of this exact {vat} standing upright together {CANH[nhom]}. The center {vat} is slightly larger and in front, one on each side slightly behind with natural overlap; all three sit firmly ON the surface with realistic contact shadows, correct perspective, scale and matching light, so they look really photographed there, not pasted. '
            'Keep the top 30% of the image clean and softly blurred for text. No added text, no logo, no people.')
if __name__ == '__main__':
    import sys; print(prompt(sys.argv[1]))
