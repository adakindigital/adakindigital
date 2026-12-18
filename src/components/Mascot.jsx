import React from 'react';
import './Mascot.css';

// The cut-outs fringe on dark backgrounds, so the mascot only ever sits on the light canvas.
const poses = {
  hologram: { width: 505, height: 900, alt: 'The Adakin robot pointing at a floating screen' },
  palm: { width: 315, height: 413, alt: 'The Adakin robot presenting with an open hand' },
  arms: { width: 243, height: 438, alt: 'The Adakin robot with arms crossed' },
  wave: { width: 295, height: 439, alt: 'The Adakin robot waving hello' },
  thumbs: { width: 262, height: 418, alt: 'The Adakin robot giving two thumbs up' },
  point: { width: 302, height: 406, alt: 'The Adakin robot pointing to the right' },
  peek: { width: 571, height: 900, alt: 'The Adakin robot peeking out from behind the edge' },
};

const Mascot = ({ pose, className = '', priority = false, decorative = false, motion = 'rise' }) => {
  const { width, height, alt } = poses[pose];
  return (
    <img
      className={`mascot mascot--${pose} mascot--${motion} ${className}`.trim()}
      src={`${import.meta.env.BASE_URL}mascot/${pose}.webp`}
      width={width}
      height={height}
      alt={decorative ? '' : alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      draggable="false"
    />
  );
};

export default Mascot;
