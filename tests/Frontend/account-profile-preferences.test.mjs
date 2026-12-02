import assert from 'node:assert/strict';
import test from 'node:test';
import { initializeAccountProfile } from '../../resources/js/modules/account-profile.js';
import { initializeAccountPreferences } from '../../resources/js/modules/account-preferences.js';

const origin = 'https://ajudae.example.test';
const settle = () => new Promise(resolve => setImmediate(resolve));

function installGlobals(t, document, respond) {
    const requests = [];
    for (const [key, value] of Object.entries({
        document,
        window: { location: new URL(origin) },
        fetch: async (url, options) => {
            requests.push({ path: url.pathname, options });
            return { ok: true, status: 200, headers: new Headers({ 'Content-Type': 'application/json' }),
                json: async () => ({ data: respond(url.pathname, options) }) };
        },
    })) {
        const previous = globalThis[key];
        globalThis[key] = value;
        t.after(() => { globalThis[key] = previous; });
    }
    return requests;
}

function editor(t, kind, fields, response) {
    let submit;
    const inputs = Object.fromEntries(fields.map(key => [key, { value: '' }]));
    const button = { disabled: false };
    const form = {
        elements: inputs,
        querySelector: selector => selector === '[type="submit"]' ? button : null,
        querySelectorAll: () => [],
        closest: () => root,
        addEventListener: (event, handler) => { if (event === 'submit') submit = handler; },
    };
    const title = kind === 'pessoa' ? 'person' : 'ong';
    const rootSelector = '[data-' + title + '-profile-edit]';
    const root = {
        dataset: kind === 'pessoa' ? { personId: '42', csrfToken: 'csrf-qa' } : { ongId: '82', csrfToken: 'csrf-qa' },
        querySelector: selector => selector === '[data-' + title + '-edit-form]' ? form : null,
    };
    const requests = installGlobals(t, { querySelector: selector => selector === rootSelector ? root : null },
        (_, options) => options.method === 'GET' ? response : JSON.parse(options.body));
    const OriginalFormData = globalThis.FormData;
    globalThis.FormData = class ProfileFormData {
        constructor(formElement) {
            assert.equal(formElement, form);
        }

        has(key) {
            return Object.hasOwn(inputs, key);
        }

        get(key) {
            return inputs[key].value;
        }
    };
    t.after(() => { globalThis.FormData = OriginalFormData; });

    initializeAccountProfile();

    return { requests, inputs, send: () => submit({ preventDefault() {} }) };
}

test('perfil Pessoa carrega o titular e envia complemento vazio como null', async t => {
    const { requests, inputs, send } = editor(t, 'pessoa', ['compl_pessoa', 'tele_pessoa', 'cpf_pessoa'], {
        pessoa_id: 42,
        compl_pessoa: 'Bloco sintético',
        tele_pessoa: '11933335555',
        cpf_pessoa: 'id-sintetico',
    });
    await settle();
    assert.equal(inputs.compl_pessoa.value, 'Bloco sintético');
    assert.equal(inputs.cpf_pessoa.value, '');
    inputs.compl_pessoa.value = '';
    await send();

    assert.equal(requests[0].path, '/conta/pessoa/dados');
    const [patch] = requests.slice(1);
    assert.equal(patch.path, '/conta/pessoa/42/dados');
    assert.equal(patch.options.headers.get('X-CSRF-TOKEN'), 'csrf-qa');
    assert.deepEqual(JSON.parse(patch.options.body), { tele_pessoa: '11933335555', compl_pessoa: null });
});

test('perfil ONG carrega e envia apenas campos editáveis do titular', async t => {
    const { requests, inputs, send } = editor(t, 'ong', ['descricao_ong', 'site_url_ong', 'cnpj_ong'], {
        ong_id: 82,
        descricao_ong: 'Descrição sintética',
        site_url_ong: 'https://ong.example.test',
        cnpj_ong: 'id-sintetico',
    });
    await settle();
    assert.equal(inputs.descricao_ong.value, 'Descrição sintética');
    assert.equal(inputs.site_url_ong.value, 'https://ong.example.test');
    assert.equal(inputs.cnpj_ong.value, '');
    inputs.descricao_ong.value = 'Descrição revisada';
    await send();

    assert.equal(requests[0].path, '/conta/ong/dados');
    const [patch] = requests.slice(1);
    assert.equal(patch.path, '/conta/ong/82/dados');
    assert.equal(patch.options.headers.get('X-CSRF-TOKEN'), 'csrf-qa');
    assert.deepEqual(JSON.parse(patch.options.body), {
        descricao_ong: 'Descrição revisada',
        site_url_ong: 'https://ong.example.test',
    });
});

test('preferências renderizam nomes e detalhes como texto e enviam a associação ao titular', async t => {
    const text = 'Aspas " e & <texto>';
    function element() {
        return {
            children: [],
            append(...children) { this.children.push(...children); },
            appendChild(child) { this.append(child); },
            setAttribute() {},
            set innerHTML(value) {
                assert.match(value, /^(?:|<option value="">Selecione um recurso<\/option>)$/);
                this.children.length = 0;
            },
        };
    }
    const list = element();
    list.querySelectorAll = () => [];
    const selector = element();
    let focused = false;
    const details = { value: text, focus() { focused = true; } };
    const feedback = {};
    let add;
    const inputs = {
        '[data-resources-list]': list,
        '[data-resources-catalog]': selector,
        '[data-resources-details]': details,
        '[data-resources-feedback]': feedback,
        '[data-resources-add]': { addEventListener: (_, action) => { add = action; } },
    };
    const root = {
        dataset: { personId: '42', csrfToken: 'csrf-qa' },
        querySelector: name => name === '[data-resources-manager]' ? { querySelector: key => inputs[key] } : null,
    };
    const requests = installGlobals(t, {
        createElement: element,
        querySelector: name => name === '[data-preferences-manager]' ? root : null,
    }, path => path === '/catalogos/recursos' ? [] : {
        recursos: [{ recurso_id: 7, nome_recurso: text, pivot: { detalhes_recurso: text } }],
    });

    initializeAccountPreferences();
    await settle();
    const [resource] = list.children;
    assert.deepEqual(resource.children.slice(0, 2).map(item => item.textContent), [text, text]);
    selector.value = '8';
    for (const value of ['', '   ']) {
        details.value = value;
        focused = false;
        await add();
        assert.equal(requests.filter(item => item.options.method === 'POST').length, 0);
        assert.equal(feedback.textContent, 'Informe o detalhe do recurso.');
        assert.equal(focused, true);
    }

    details.value = '  ' + text + '  ';
    await add();

    const [post] = requests.filter(item => item.options.method === 'POST');
    assert.equal(post.path, '/conta/pessoa/42/recursos');
    assert.equal(post.options.headers.get('X-CSRF-TOKEN'), 'csrf-qa');
    assert.deepEqual(JSON.parse(post.options.body), { recurso_id: 8, detalhes_recurso: text });
});
