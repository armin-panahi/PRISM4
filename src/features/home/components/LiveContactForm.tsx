import { submitContact } from '../services/submitContact'
import ContactForm from './ContactForm'

export default function LiveContactForm() {
  return <ContactForm onSubmit={submitContact} />
}
