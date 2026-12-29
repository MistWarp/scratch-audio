# MistWarp audio

The VM calls `src/AudioEngine.js` directly. Keep its API and player and effect methods stable. Use `SoundPlayer.js` for individual sounds, `SoundBank.js` for target sounds, `effects/` for pitch, pan and volume, and `Loudness.js` for microphone input. Preserve ADPCM decoding. Resume suspended AudioContexts after a user gesture.

## Verify

Preserve Scratch timing and effects, including the [sound parity regression](https://git.rotur.dev/Mist/scratch-parity). Run `npm test` once for lint, tap and build, then `npm run check:conventions`. This tap version lacks the terse reporter. No code comments or em dashes.

## Pull requests

Open against this fork with `gh pr create -R MistWarp/scratch-audio --base develop`. Keep commits and PRs free of tool attribution. Keep READMEs brief and put documentation in [MistWarp/docs](https://mistwarp.org/docs/).
