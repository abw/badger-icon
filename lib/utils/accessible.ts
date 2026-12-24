export type AccessibleOptions = {
  title?: string,
  label?: string,         // aria-label
  labelledBy?: string     // aria-labelledby
}

/**
 * Generate the accessibility properties for an icon.  An icon that has a title
 * or label is an image that should be announced by a screen reader.  Otherwise
 * it's assumed to be decorative and is hidden.
 */

export const accessibleProps = ({
  title,
  label,
  labelledBy
}: AccessibleOptions) =>
  title || label || labelledBy
    ? {
        role: 'img',
        'aria-label': label || (labelledBy ? undefined : title),
        'aria-labelledby': labelledBy
      }
    : {
        'aria-hidden': true
      }
