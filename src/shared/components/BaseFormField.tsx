import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { type ReactNode, useId } from "react"

/**
 * Accessibility props for the form control rendered inside {@link BaseFormField}.
 * Spread them onto the `<input>` / `<select>` / `<textarea>` so the label, error and hint
 * are announced by screen readers.
 */
export type FieldControlProps = {
  /** Control id; the label's `htmlFor` points to it. */
  id: string
  /** `true` while an error is shown. */
  "aria-invalid": boolean
  /** Id of the error message, or of the hint when there is no error. */
  "aria-describedby": string | undefined
  /** Mirrors `required` for assistive technology (native validation stays off with `noValidate`). */
  "aria-required": boolean | undefined
  /** Mirrors the field's `disabled` prop. */
  disabled: boolean
}

export type BaseFormFieldProps = {
  /**
   * Field label (text or custom node)
   */
  label?: ReactNode

  /**
   * Control id (used for the label's htmlFor and the message ids). Defaults to a generated id.
   */
  fieldName?: string

  /**
   * Error message from zod validation or backend (`setError`)
   */
  error?: string | null

  /**
   * Mark field as required (UI only)
   */
  required?: boolean

  /**
   * Optional helper / hint text
   */
  hint?: string

  /**
   * Disable field
   */
  disabled?: boolean

  /**
   * Render the control and spread the given props onto it:
   * `{(control) => <input {...control} {...register("name")} />}`
   */
  children: (control: FieldControlProps) => ReactNode
}

/**
 * BaseFormField
 *
 * Headless form field wrapper with:
 * - Reserved space for label & messages (prevents layout shift)
 * - Accessible error & hint handling: the control receives `id`, `aria-invalid`,
 *   `aria-describedby` and `aria-required` through the `children` render function
 *
 * Responsibilities:
 * - Layout & accessibility only
 * - Does NOT manage form state or validation logic (react-hook-form does)
 */
export default function BaseFormField({
  label = "",
  fieldName = "",
  error = null,
  required = false,
  hint = "",
  disabled = false,
  children,
}: BaseFormFieldProps) {
  const uid = useId()
  const controlId = fieldName || uid

  /** Disabled fields do not display errors */
  const hasError = Boolean(error) && !disabled
  const errorId = hasError ? `${controlId}-error` : undefined
  const hintId = hint && !hasError ? `${controlId}-hint` : undefined

  const control: FieldControlProps = {
    id: controlId,
    "aria-invalid": hasError,
    "aria-describedby": errorId || hintId,
    "aria-required": required || undefined,
    disabled,
  }

  return (
    <Stack sx={{ gap: 0.5 }}>
      {/* Label (reserved height to prevent layout shift) */}
      <Typography
        component="label"
        htmlFor={controlId}
        variant="body2"
        sx={{
          ml: 1,
          minHeight: 8,
          display: "flex",
          alignItems: "flex-end",
          fontWeight: 500,
          color: disabled ? "text.disabled" : "text.secondary",
        }}
      >
        <Box component="span" sx={{ visibility: label ? "visible" : "hidden" }}>
          {label || "placeholder"}
        </Box>

        {required && !disabled && label && (
          <Box component="span" sx={{ ml: 0.25, color: "error.main" }} aria-hidden="true">
            *
          </Box>
        )}
      </Typography>

      {/* Input */}
      <Box sx={{ display: "flex", minHeight: 48, alignItems: "center" }}>{children(control)}</Box>

      {/* Message row (reserved height) */}
      <Box sx={{ ml: 1, minHeight: 8, typography: "body2" }} aria-live="polite">
        {hasError ? (
          <Box component="p" id={errorId} sx={{ m: 0, color: "error.main" }}>
            {error}
          </Box>
        ) : (
          hint && (
            <Box component="p" id={hintId} sx={{ m: 0, color: "text.secondary" }}>
              {hint}
            </Box>
          )
        )}
      </Box>
    </Stack>
  )
}
