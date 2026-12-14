# WCDA — owner review preview

This branch is a review candidate based on commit `7568450f5c3af34b1ccc3f899f881e2a66a712ec`. It is not an approved production release. Hostinger has not been changed.

Included: the supplied Adult ($499/year) and Kids ($399/year) membership plans, the supplied Dr. Matute and Dr. Vega biographies, navigation labels About Us and Contact Us, a normal pointer, Office Hours, and reversible hiding of Recent Articles, Subscribe, Specialist Team, and the two Contact selectors. The old template pricing cards and unapproved individual prices are hidden, not removed from source. The Book Online action still goes to Contact.

Pending owner materials: approved About hero photo; suitable service photos; exact Facebook and Instagram profile URLs; final Book Online destination or label; and any approved individual service prices. Existing images remain as placeholders and social destinations must not be invented.

Next.js and eslint-config-next were updated from 16.4.2 to 16.5.1 because the former stopped the export with a security warning. Validation: TypeScript, ESLint, Vercel build, Hostinger build, editorial and brand checks, and the local Hostinger HTTP verifier (25/25 HTML pages and 25/25 Vercel content parity). The HTTP verifier also reports two missing navigation targets and five missing resources inherited from the original HTML. Visual and interaction review on desktop, tablet, and mobile is still required before approval or production upload.

The preview must retain `X-Robots-Tag: noindex, nofollow, noarchive` from `vercel.json`. This branch does not replace the existing Git history or the production deployment.
