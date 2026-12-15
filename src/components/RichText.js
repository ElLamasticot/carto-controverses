import { h, defineComponent } from 'vue'
import { glossaire, termPatterns, findRef, refId, refToText } from '../data/annexes'
import { showTip, hideTip } from '../composables/tooltip'
import { scrollToId } from '../composables/useDepth'
import { openActorId, closeActor } from '../composables/store'

// Affiche un texte en ajoutant automatiquement :
//  - **gras** et *italique*
//  - les termes du glossaire (info-bulle)
//  - les citations « (Auteur, année) » cliquables vers la bibliographie

const defs = Object.fromEntries(glossaire.map((g) => [g.term, g.def]))
const compiled = termPatterns.map((t) => ({ ...t, test: new RegExp(`^(?:${t.re})$`, 'u') }))

const CITE = String.raw`\((?<cite>[^()]*?(?:19|20)\d{2}[a-z]?[^()]*)\)`
const BOLD = String.raw`\*\*(?<bold>.+?)\*\*`
const EM = String.raw`(?<![*\p{L}])\*(?<em>[^*\n]+?)\*(?![*])`
const TERM = String.raw`(?<![\p{L}])(?<term>${termPatterns.map((t) => t.re).join('|')})(?![\p{L}])`
const RE = new RegExp([CITE, BOLD, EM, TERM].join('|'), 'gu')

function goToRef(e, id) {
  e.preventDefault()
  hideTip(0)
  const go = () => {
    scrollToId(id)
    const el = document.getElementById(id)
    if (el) {
      el.classList.remove('flash')
      void el.offsetWidth
      el.classList.add('flash')
    }
  }
  if (openActorId.value) {
    closeActor()
    setTimeout(go, 80)
  } else go()
}

function renderCite(inner) {
  const pieces = inner.split(/\s*;\s*/)
  const out = ['(']
  pieces.forEach((piece, i) => {
    if (i) out.push(' ; ')
    const ref = findRef(piece)
    if (!ref) {
      out.push(piece)
      return
    }
    const id = refId(ref.key)
    out.push(
      h(
        'a',
        {
          class: 'cite-link',
          href: '#' + id,
          onClick: (e) => goToRef(e, id),
          onMouseenter: (e) =>
            showTip(e.currentTarget, { kicker: 'Source', title: `${ref.authors}, ${ref.year}`, body: refToText(ref) }),
          onMouseleave: () => hideTip(),
          onFocus: (e) =>
            showTip(e.currentTarget, { kicker: 'Source', title: `${ref.authors}, ${ref.year}`, body: refToText(ref) }),
          onBlur: () => hideTip()
        },
        piece
      )
    )
  })
  out.push(')')
  return h('span', { class: 'cite' }, out)
}

function renderTerm(text, seen) {
  const entry = compiled.find((t) => t.test.test(text))
  if (!entry || seen.has(entry.term)) return text
  seen.add(entry.term)
  const data = { kicker: 'Glossaire', title: entry.term, body: defs[entry.term] }
  // <span role="button"> plutôt que <button> : un bouton ne peut pas se couper
  // sur plusieurs lignes, ce qui casse la mise en page des termes longs.
  return h(
    'span',
    {
      role: 'button',
      tabindex: 0,
      class: 'term',
      onKeydown: (e) => e.key === 'Enter' && showTip(e.currentTarget, data),
      onMouseenter: (e) => showTip(e.currentTarget, data),
      onMouseleave: () => hideTip(),
      onFocus: (e) => showTip(e.currentTarget, data),
      onBlur: () => hideTip(),
      onClick: (e) => showTip(e.currentTarget, data)
    },
    text
  )
}

export function parse(str, seen = new Set(), opts = {}) {
  const out = []
  let last = 0
  for (const m of str.matchAll(RE)) {
    if (m.index > last) out.push(str.slice(last, m.index))
    const g = m.groups
    if (g.cite != null) out.push(opts.noCite ? m[0] : renderCite(g.cite))
    else if (g.bold != null) out.push(h('strong', parse(g.bold, seen, opts)))
    else if (g.em != null) out.push(h('em', parse(g.em, seen, opts)))
    else if (g.term != null) out.push(opts.noTerms ? g.term : renderTerm(g.term, seen))
    last = m.index + m[0].length
  }
  if (last < str.length) out.push(str.slice(last))
  return out
}

export default defineComponent({
  name: 'RichText',
  props: {
    text: { type: String, required: true },
    tag: { type: String, default: 'p' },
    noTerms: Boolean,
    noCite: Boolean
  },
  setup(props) {
    return () => {
      const seen = new Set()
      const opts = { noTerms: props.noTerms, noCite: props.noCite }
      const blocks = props.text.split(/\n\n+/)
      if (blocks.length > 1 && props.tag === 'p') {
        return h(
          'div',
          { class: 'rich' },
          blocks.map((b) => h('p', parse(b, seen, opts)))
        )
      }
      return h(props.tag, parse(props.text, seen, opts))
    }
  }
})
