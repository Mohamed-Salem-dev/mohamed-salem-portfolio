# Hero background video

Place your cinematic background video at:

```
public/videos/hero-background.mp4
```

The hero component detects this file automatically at build time. When present it
is rendered as a muted, autoplaying, looping, inline background video with the
poster above. When absent, the hero uses the designed gradient canvas fallback —
no broken media request, no placeholder.

Keep the file optimized (ideally 2–6 MB, H.264 MP4). Do not add copyrighted
footage you are not licensed to use.
