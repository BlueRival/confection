import { describe } from 'vitest';
import { testMediaPlayer } from './media-player-tests.ts';

describe('the media player in firefox', () => {
  testMediaPlayer('firefox');
});
