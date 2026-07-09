'use client';

/**
 * ContainedPreview - A CSS Containment-based preview wrapper.
 *
 * Key insight: `contain: layout paint` makes `position: fixed` descendants
 * behave as `position: absolute` relative to THIS element instead of the
 * browser viewport. This prevents the 3D character model's `position: fixed`
 * CSS (applied at screen widths > 1025px) from escaping the preview card.
 *
 * This is simpler and more reliable than using iframes for this use case.
 */

import React from 'react';

interface ContainedPreviewProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function ContainedPreview({ children, className, style }: ContainedPreviewProps) {
  return (
    <div
      className={className}
      style={{
        // CSS Containment: fixed descendants are fixed relative to this element
        contain: 'layout paint',
        // Clip anything that overflows
        overflow: 'hidden',
        // Establish new stacking context
        isolation: 'isolate',
        position: 'relative',
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
