#!/usr/bin/env python3
"""Build the basic-only edition of MoleculeLab AI from this repository.

Usage:  python tools/make-basic.py <target-folder>

Copies the three basic tools (Molecular Exploration, Molecular Properties,
Reactions & Synthesis) plus My Molecules, About and Terms, with the libraries
they need, into <target-folder>. The Molecular Screening and Functional
Molecules pages are left out, and site.js is patched so the copy always runs
in English, Basic mode, with the mode and language switches hidden.
Files in <target-folder> that are not part of the build (.git, etc.) are kept.
"""
import os, re, shutil, sys

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ['index.html', 'explorer.html', 'property.html', 'reaction.html',
         'library.html', 'about.html', 'terms.html']
VENDOR = ['ketcher', 'rdkit', 'openchemlib', '3dmol']

def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    dst = os.path.abspath(sys.argv[1])
    if os.path.abspath(dst) == SRC:
        sys.exit('Target must not be the source repository.')
    os.makedirs(dst, exist_ok=True)
    for p in PAGES:
        shutil.copy2(os.path.join(SRC, p), os.path.join(dst, p))
    for v in VENDOR:
        t = os.path.join(dst, 'vendor', v)
        if os.path.isdir(t):
            shutil.rmtree(t)
        shutil.copytree(os.path.join(SRC, 'vendor', v), t)
    shutil.copy2(os.path.join(SRC, 'LICENCES.md'), os.path.join(dst, 'LICENCES.md'))
    js = open(os.path.join(SRC, 'site.js'), encoding='utf-8').read()
    # always public edition: ignore ?edition=full, force the flag on
    assert js.count('edition=(public|full)') == 1
    js = js.replace('edition=(public|full)', 'edition=(public)')
    assert js.count("ed = sessionStorage.getItem('ml-ed'); } catch (e) {}") == 1
    js = js.replace("ed = sessionStorage.getItem('ml-ed'); } catch (e) {}",
                    "sessionStorage.setItem('ml-ed', 'public'); ed = 'public'; } catch (e) {}")
    open(os.path.join(dst, 'site.js'), 'w', encoding='utf-8', newline='\n').write(js)
    print('Built basic edition in', dst)

main()
