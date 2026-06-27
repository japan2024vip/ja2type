# Speech Confirmation Dialog Design

## Goal

Improve practice speech input by separating recognition from matching. The user should see and edit the recognized Japanese text before it is applied to the current typing practice sentence.

## Problem

The current speech button recognizes speech and immediately writes the result into the hidden practice input. When recognition is wrong, the user cannot see what was recognized before matching begins. This makes speech input feel broken and makes Web Speech or Vosk issues hard to diagnose.

## Selected Approach

Use a centered speech input dialog.

When the user clicks the speech button:

1. Open a centered dialog titled `语音输入`.
2. Start recording and recognition automatically.
3. Put the recognized Japanese text into an editable text area.
4. Let the user edit the recognized text.
5. Apply the text only when the user clicks `匹配练习`.

The dialog also provides `重新录音` and `取消`.

## User Interface

The dialog appears above the practice page without changing the current lesson or sentence.

Dialog contents:

- Title: `语音输入`
- Status text:
  - `正在听...`
  - `正在识别...`
  - `识别完成`
  - `识别失败，请重新录音`
- Editable text area for recognized Japanese.
- Actions:
  - `重新录音`
  - `匹配练习`
  - `取消`

The speech icon button keeps the existing visual style. While recognition is active, it uses the existing active icon-button state.

## Recognition Flow

Speech recognition keeps the current online/offline strategy:

1. If the browser is online and Web Speech API is available, try Web Speech first with `ja-JP`.
2. If Web Speech is unavailable, empty, or fails, record audio and send it to `/api/speech-recognition`.
3. The server recognizes the audio with local Vosk using `model-ja`, with the current Python Vosk fallback available when Node Vosk is unavailable.

Recognition results are not applied directly to practice. They only update the dialog text area.

## Matching Flow

When the user clicks `匹配练习`:

- If the text area is empty, keep the dialog open and show an empty-result status.
- In normal practice mode, apply the edited Japanese text to the current practice input and reuse the existing `handleTypingInput(false)` flow.
- In romaji practice mode:
  - If the edited Japanese text matches the current sentence after Japanese punctuation/space normalization, apply the current romaji target.
  - Otherwise, convert the edited Japanese text to romaji with the existing reading/romaji helpers and then apply it.

This preserves the existing typing validation, highlighting, progress, and completion behavior.

## Error Handling

- Microphone permission denied: keep the dialog open and show a failure status.
- Recognition returns no text: keep the dialog open, show empty-result status, and allow `重新录音`.
- Vosk endpoint failure: keep the dialog open and show failure status.
- Clicking `取消` closes the dialog and leaves the current practice state unchanged.

## Testing

Add focused tests for:

- The speech dialog HTML exists with title, text area, and three actions.
- The speech button opens the dialog and starts recognition.
- Recognition fills the dialog text area instead of immediately applying to `#typingInput`.
- `匹配练习` applies the dialog text through the existing practice input path.
- `重新录音` clears the dialog text and starts recognition again.
- The Vosk server endpoint remains covered by the existing speech recognition API test.

## Out Of Scope

- Real-time streaming speech transcription.
- Sentence-by-sentence pronunciation scoring.
- Saving recognized speech history.
- Changing the current Web Speech and Vosk backend selection order.
