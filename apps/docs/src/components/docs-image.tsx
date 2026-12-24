import * as React from 'react';

export function DocsImage({
  alt,
  height,
  src,
  width,
  ...props
}: React.ComponentProps<'img'> & { height?: number; width?: number }) {
  // Docs images are local files under public/; use a plain img to avoid
  // requiring every asset to be registered in next.config images.
  return (
    <img
      {...props}
      alt={alt ?? ''}
      className="my-6 rounded-lg border"
      height={height}
      src={src}
      width={width}
    />
  );
}
