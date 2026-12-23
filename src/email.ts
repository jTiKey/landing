import { onMounted, ref } from 'vue'

// Joined in the visitor's browser, so the whole address never appears in the published
// files. That stops the simplest spam bots.
const mailbox = { user: 'hello', host: 'jtikey.com' }

/** The address to write to; empty until the page is running in a browser. */
export function useEmail() {
  const email = ref('')
  onMounted(() => (email.value = Object.values(mailbox).join('@')))
  return email
}
