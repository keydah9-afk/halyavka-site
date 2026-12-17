# -*- coding: utf-8 -*-
# Спільні шматки для генераторів data-файлів зі «зміст.html» (h2 = розділ, h3 = тема/урок,
# <a href="готово/<id>.html"> = кнопка). Використовують gen_onatii5.py, gen_lystopad_mat4.py,
# gen_ponomareva_ukr4.py. Старі генератори (gen_onatii8.py тощо) мають свої копії — не чіпати.
import re, html, os

SAVE = "/Users/grisana/Developer/save my images/файлы"
REPO = "/Users/grisana/Developer/halyavka-CLODE"


def text(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s)).strip().replace("'", '’')


def parse(zm_path):
    """[(розділ, [(тема або '', [id…])])] у порядку зміста."""
    zm = open(zm_path, encoding='utf-8').read().split('<body', 1)[1]
    out = []
    for m in re.finditer(r'<h2[^>]*>(.*?)</h2>|<h3[^>]*>(.*?)</h3>|<a [^>]*href="готово/([^"]+)\.html"', zm, re.S):
        if m.group(1) is not None:
            out.append((text(m.group(1)), []))
        elif m.group(2) is not None:
            out[-1][1].append((text(m.group(2)), []))
        else:
            if not out[-1][1]:
                out[-1][1].append(('', []))
            out[-1][1][-1][1].append(m.group(3))
    return out


def real_files(d):
    return {f[:-5] for f in os.listdir(d) if f.endswith('.webp') and not f.startswith('._')}


def check(flat, d, what):
    """Обов'язкова звірка: кнопки == файли, без дублів. Падає, якщо ні."""
    real = real_files(d)
    miss, extra, dups = sorted(real - set(flat)), sorted(set(flat) - real), len(flat) - len(set(flat))
    print(f'{what}: кнопок {len(flat)} | файлів {len(real)} | missing {len(miss)} {miss[:8]} | extra {len(extra)} {extra[:8]} | dup {dups}')
    assert not miss and not extra and not dups, f'{what}: звірка не зійшлась'
    return len(real)


def js(s):
    return "'" + str(s).replace('\\', '\\\\').replace("'", "\\'") + "'"


def compress(ns):
    out, i = [], 0
    while i < len(ns):
        j = i
        while j + 1 < len(ns) and ns[j + 1] == ns[j] + 1:
            j += 1
        if j - i >= 2:
            out.append(f'...range({ns[i]}, {ns[j]})')
        else:
            out.extend(str(v) for v in ns[i:j + 1])
        i = j + 1
    return ', '.join(out)


def items(xs):
    """Список кнопок: числа стискаються в range(), рядки/пари йдуть як є (порядок зберігається)."""
    parts, run = [], []
    for x in xs:
        if isinstance(x, int):
            run.append(x)
            continue
        if run:
            parts.append(compress(run)); run = []
        parts.append(js(x) if isinstance(x, str) else '{ file: %s, label: %s }' % (js(x[0]), js(x[1])))
    if run:
        parts.append(compress(run))
    return ', '.join(parts)


TYPES = '''export type ExItem = number | string | { file: string; label: string };
export interface Topic {
  title: string;
  numbers: ExItem[];
  collapsed?: boolean;
}
export interface Paragraph {
  title: string;
  topics: Topic[];
}
export interface Section {
  rozdil: string;
  paragraphs: Paragraph[];
}

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

const countOf = (s: Section[]) =>
  s.flatMap((x) => x.paragraphs.flatMap((p) => p.topics.flatMap((t) => t.numbers))).length;
'''


def meta_ts(name, m):
    L = [f'export const {name} = {{']
    for k, v in m.items():
        L.append(f'  {k}: {v if isinstance(v, int) else js(v)},')
    return L + ['};', '']


def sections_ts(name, secs):
    """secs: [(розділ, [(тема, [item…])])]"""
    L = [f'export const {name}: Section[] = [']
    for rname, topics in secs:
        L += ['  {', f'    rozdil: {js(rname)},', '    paragraphs: [', "    { title: '', topics: ["]
        for tp in topics:  # (тема, [item…]) або (тема, [item…], 'collapsed') — згорнутий спецблок
            tname, xs = tp[0], tp[1]
            col = ' collapsed: true,' if len(tp) > 2 and tp[2] == 'collapsed' else ''
            L.append(f'      {{ title: {js(tname)},{col} numbers: [{items(xs)}] }},')
        L += ['    ] },', '    ],', '  },']
    return L + ['];', '']


def flat_ids(secs):
    return [str(x) if not isinstance(x, tuple) else x[0] for _, ts in secs for tp in ts for x in tp[1]]
