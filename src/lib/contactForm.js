import { personalInfo } from '../data/personalInfo.js';

/** Where the form posts to. Without it, the contact section shows links only. */
export const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT || personalInfo.contactFormEndpoint;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an object of field name -> message for every invalid field. */
export function validateContact({ name, email, subject, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!email.trim()) errors.email = 'Enter your email so I can reply.';
  else if (!EMAIL.test(email.trim())) errors.email = 'Enter a full email address, like name@example.com.';
  if (!subject.trim()) errors.subject = 'Add a short subject.';
  if (!message.trim()) errors.message = 'Write a message.';
  else if (message.trim().length < 10) errors.message = 'Add a little more detail (at least 10 characters).';
  return errors;
}

/** Posts the message as JSON. Throws if the service does not accept it. */
export async function sendContact(endpoint, values) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Contact endpoint answered ${response.status}`);
}
