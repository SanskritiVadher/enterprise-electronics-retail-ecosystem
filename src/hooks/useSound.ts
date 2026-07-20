/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SoundType } from '../types';
import { soundEngine } from '../lib/soundEngine';
import { useCore } from '../providers/CoreProvider';

export function useSound() {
  const { soundPreferences } = useCore();

  const playSound = (type: SoundType) => {
    soundEngine.play(type);
  };

  const getHoverProps = () => {
    return {
      onMouseEnter: () => {
        if (!soundPreferences.muted) {
          soundEngine.play('hover');
        }
      },
    };
  };

  const getClickProps = (callback?: () => void) => {
    return {
      onClick: () => {
        if (!soundPreferences.muted) {
          soundEngine.play('click');
        }
        if (callback) {
          callback();
        }
      },
    };
  };

  return {
    play: playSound,
    hoverProps: getHoverProps(),
    getHoverProps,
    getClickProps,
    muted: soundPreferences.muted,
    volume: soundPreferences.volume,
  };
}
