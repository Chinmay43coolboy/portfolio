// Keep media delivery aligned with the portfolio's public Workers subdomain.
window.portfolioMediaOrigin = /^portfolio\.[a-z0-9-]+\.workers\.dev$/i.test(location.hostname)
  ? location.protocol + "//portfolio-media." + location.hostname.slice("portfolio.".length)
  : "https://portfolio-media.cappachinu.workers.dev";

window.portfolioCloud = {
  "reel-previews/saas-featured-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221383/chinmay-portfolio/saas-featured-original.mp4",
  "reel-previews/featured-02-latest.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221401/chinmay-portfolio/featured-02-latest.mp4",
  "reel-previews/bagul-edit.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225732/bagul-edit.mp4",
  "assets/kaam-25-visualizer.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225720/kaam-25-visualizer.mp4",
  "reel-previews/sensibly-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221373/chinmay-portfolio/sensibly-original.mp4",
  "reel-previews/fraxxo-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225720/fraxxo-original.mp4",
  "reel-previews/auction-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225717/auction-original.mp4",
  "reel-previews/villa-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225722/villa-original.mp4",
  "reel-previews/peptavo-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225713/peptavo-original.mp4",
  "assets/social-ad.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221409/chinmay-portfolio/social-ad.mp4",
  "reel-previews/soft-drink-motion-small.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221414/chinmay-portfolio/soft-drink-motion-small.mp4",
  "reel-previews/almost-human-small.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225714/almost-human-small.mp4",
  "reel-previews/tu-hi-meri-shab-hai-small.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221424/chinmay-portfolio/tu-hi-meri-shab-hai-small.mp4",
  "reel-previews/ido-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221430/chinmay-portfolio/ido-original.mp4",
  "reel-previews/sergio-testimonial.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221436/chinmay-portfolio/sergio-testimonial.mp4",
  "reel-previews/atharvamusic-testimonial-updated.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798221442/chinmay-portfolio/atharvamusic-testimonial-updated.mp4",
  "reel-previews/tanmay-luthia-testimonial.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225717/tanmay-luthia-testimonial.mp4",
  "reel-previews/ajit-mahato-testimonial-full.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798225715/ajit-mahato-testimonial-full.mp4",
  "reel-previews/varsh-sharma-testimonial.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798313932/chinmay-portfolio/varsh-sharma-testimonial.mp4"
};

// R2 serves existing MP4 files without any on-demand transformations.
window.portfolioR2 = {
  "reel-previews/saas-featured-original.mp4": window.portfolioMediaOrigin + "/original/saas-featured-original.mp4",
  "reel-previews/featured-02-latest.mp4": window.portfolioMediaOrigin + "/original/featured-02-latest.mp4",
  "reel-previews/bagul-edit.mp4": window.portfolioMediaOrigin + "/original/bagul-edit.mp4",
  "assets/kaam-25-visualizer.mp4": window.portfolioMediaOrigin + "/original/kaam-25-visualizer.mp4",
  "reel-previews/sensibly-original.mp4": window.portfolioMediaOrigin + "/original/sensibly-original.mp4",
  "reel-previews/fraxxo-original.mp4": window.portfolioMediaOrigin + "/original/fraxxo-original.mp4",
  "reel-previews/auction-original.mp4": window.portfolioMediaOrigin + "/original/auction-original.mp4",
  "reel-previews/villa-original.mp4": window.portfolioMediaOrigin + "/original/villa-original.mp4",
  "reel-previews/peptavo-original.mp4": window.portfolioMediaOrigin + "/original/peptavo-original.mp4",
  "assets/social-ad.mp4": window.portfolioMediaOrigin + "/original/social-ad.mp4",
  "reel-previews/soft-drink-motion-small.mp4": window.portfolioMediaOrigin + "/original/soft-drink-motion-small.mp4",
  "reel-previews/almost-human-small.mp4": window.portfolioMediaOrigin + "/original/almost-human-small.mp4",
  "reel-previews/tu-hi-meri-shab-hai-small.mp4": window.portfolioMediaOrigin + "/original/tu-hi-meri-shab-hai-small.mp4",
  "reel-previews/ido-original.mp4": window.portfolioMediaOrigin + "/original/ido-original.mp4",
  "reel-previews/sergio-testimonial.mp4": window.portfolioMediaOrigin + "/original/sergio-testimonial.mp4",
  "reel-previews/atharvamusic-testimonial-updated.mp4": window.portfolioMediaOrigin + "/original/atharvamusic-testimonial-updated.mp4",
  "reel-previews/tanmay-luthia-testimonial.mp4": window.portfolioMediaOrigin + "/original/tanmay-luthia-testimonial.mp4",
  "reel-previews/ajit-mahato-testimonial-full.mp4": window.portfolioMediaOrigin + "/original/ajit-mahato-testimonial-full.mp4",
  "reel-previews/varsh-sharma-testimonial.mp4": window.portfolioMediaOrigin + "/original/Varsh%20Sharma.mp4"
};
