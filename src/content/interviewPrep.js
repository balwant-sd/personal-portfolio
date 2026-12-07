// Content for the hidden /learn page.
//
// Balwant supplies the items (topics, questions, concerns, bottlenecks,
// blockers, edge scenarios, race conditions) and any links to keep.
// The notes for each item are researched and written from those items.
// Nothing goes in here that he didn't ask for. Each topic lives in its own
// file under ./learn; this file sets their order.
//
// Item shape:
// {
//   id: 'unique-id',        // must stay unchanged: progress is saved against it
//   kind: 'Concept',        // Concept | Question | Concern | Bottleneck | Blocker | Edge case | Race condition
//   title: 'The item as given',
//   notes: ['Paragraph or point', '...'],   // the researched write-up
//   links: [{ title: 'Name', url: 'https://...' }], // only links he provides
// }

import apis from './learn/apis'
import behavioural from './learn/behavioural'
import css from './learn/css'
import databases from './learn/databases'
import devops from './learn/devops'
import dsa from './learn/dsa'
import html from './learn/html'
import javascript from './learn/javascript'
import nextjs from './learn/nextjs'
import nodejs from './learn/nodejs'
import performanceA11y from './learn/performanceA11y'
import quality from './learn/quality'
import react from './learn/react'
import storage from './learn/storage'
import systemDesign from './learn/systemDesign'

export const topics = [
  html,
  css,
  javascript,
  react,
  nextjs,
  storage,
  nodejs,
  databases,
  apis,
  systemDesign,
  dsa,
  devops,
  quality,
  performanceA11y,
  behavioural,
]
