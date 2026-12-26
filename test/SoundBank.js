const test = require('tap').test;

const SoundBank = require('../src/SoundBank');

const makePlayer = (id, isPlaying = false) => {
    let finish;
    const finished = new Promise(resolve => {
        finish = resolve;
    });
    const player = {
        id,
        isPlaying,
        disposed: 0,
        finished: () => finished,
        dispose () {
            this.disposed++;
        },
        end () {
            this.isPlaying = false;
            finish();
        }
    };
    return player;
};

const makeBank = () => {
    const chains = [];
    const prime = {
        clone () {
            const chain = {
                disposed: 0,
                dispose () {
                    this.disposed++;
                }
            };
            chains.push(chain);
            return chain;
        }
    };
    return {bank: new SoundBank({DECAY_DURATION: 0.001}, prime), chains};
};

test('removeSoundPlayer releases the player, effects and target', t => {
    const {bank, chains} = makeBank();
    const removed = makePlayer('removed');
    const kept = makePlayer('kept');
    bank.addSoundPlayer(removed);
    bank.addSoundPlayer(kept);
    bank.getSoundEffects('removed');
    bank.playerTargets.set('removed', {});

    bank.removeSoundPlayer('removed');
    bank.removeSoundPlayer('removed');
    bank.removeSoundPlayer('missing');

    t.same(Object.keys(bank.soundPlayers), ['kept']);
    t.equal(removed.disposed, 1);
    t.equal(chains[0].disposed, 0, 'effects stay connected while the sound fades out');
    t.equal(bank.soundEffects.size, 0);
    t.equal(bank.playerTargets.size, 0);
    setTimeout(() => {
        t.equal(chains[0].disposed, 1);
        t.end();
    }, 30);
});

test('removeSoundPlayer lets a playing sound finish first', t => {
    const {bank} = makeBank();
    const player = makePlayer('playing', true);
    bank.addSoundPlayer(player);

    bank.removeSoundPlayer('playing');
    t.equal(bank.soundPlayers.playing, player);
    t.equal(player.disposed, 0);

    player.end();
    return player.finished().then(() => {
        t.notOk('playing' in bank.soundPlayers);
        t.equal(player.disposed, 1);
    });
});
