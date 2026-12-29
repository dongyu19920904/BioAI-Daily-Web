const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const body = content => content.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
// Pure editorial check. One short text is one study. Markdown headings start
// independent items. A restriction in one item cannot excuse an overclaim in another.
function prose(text) {
    return text.normalize('NFKC')
        .replace(/^\s*>[^\n]*$/gm, '')
        .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]+\)/g, '$1')
        .replace(/https?:\/\/[^\s，。；]+/gu, '')
        .replace(/[*_]/g, '')
        .replace(/(?<=\p{Script=Han})[ \t]+(?=\p{Script=Han})/gu, '');
}

// Keep status polarity separate from its evidence target. The same target
// may be a topic before the comma, or a complement inside the predicate.
const stagePredicate = /(未|没有|尚无|缺[乏少]|已(?:经)?)(进入(?:人体)?临床(?:试验|验证)?(?:阶段)?|(?:有)?人体(?:效果|疗效)?证据|正式发表|(?:经(?:过)?|完成|通过)?同行(?:专家审核|评审|评议)|(?:完成|通过|得到|获得|经(?:过)?)?(?:在|由)?(?:独立|外部|人体|患者|人群|临床|实验室|实验|湿实验|队列|试验){0,4}(?:中|的)?(?:得到|获得)?验证)(?=$|能否|对|于)/u;
const stageTopic = /在(?:独立|外部)?(?:人体|患者|人群|临床|实验室|动物)(?:队列|试验)?中?(?:尚|仍|还|目前)?$/u;
const causalQuestion = /(?:确认|证明|确立|推断).{0,8}因果/u;
const openQuestion = /是否|能否/u;
const openAnswer = /(?:尚|仍|还)(?:不明确|不清楚|[需待].{0,12}验证)$/u;
const preprint = /(?<=^|来自|据|为|是|这|一|仍在|仍处|处于|属于|以)(?:[项份篇]|论文)?预印本(?=$|阶段|形式|论文|研究|介绍|提出|仍|仅|只|[A-Z])/u;
const reference = /(?:说法|判断|结论|观点|表述|描述|限制|宣传|主张|宣称|句话|[首前上此该]句|前文)/u;
const repudiation = /撤[回销]|删[去除]|否定|推翻|驳斥|证伪|取代|不(?:成立|正确|准确|实)|有误|误[读解]|错[误了]|相反|并非如此|不对|是假的|(?:没有|缺乏)依据/u;
const denied = /并非|并不|不是|否认|(?:未|没有|不曾)(?:[宣声]称|说|表示)|不能说(?!明)|不属|不代表|不等于|非$|所谓|假设|如果/u;
const limitVerb = /(?:尚无|没有|缺乏)(?:直接)?证据|(?:不能|无法|不足以|不可|未能|难以|尚未|没有)(?:直接|据此)?(?:证[明实]|说明|确[认定立]|推[断出]|判[定断]|断[定言]|得出|认定|表明|回答|建立|(?=外推|推及|推广))|不(?:等于|代表|意味着|支持|认可)/u;
const person = /对人(?:体|类)?(?:[有无]效|有益|起效)|人(?:体|类)?(?:就|也)?(?:一定|必然|会|能|可)?获益|人体(?:效果|疗效)(?:确凿|明确|已获证实)|(?:外推|推及|推广)(?:到|至|于)?(?:人[体类群]|患者)/u;
const correlation = /关联|相关(?:性|数据|关系|联|$|而非|但|不|(?=无法|不能|尚|还|仍|足以|就能))/u;
// Parse both "X is the cause" and "the cause is X". A risk, date or
// difference on its own is not a causal predicate.
const causePredicate = /(?:有|存在|是|意味着|确立|建立)?因果(?:关系|效果)?|是.{1,18}原因|导致|造成|引[起发]|(?:降低|增加|提高)风险/u;
const causeTopic = /(?:原因|起因|成因|因果关系)(?:(?![没不未是否])\p{Script=Han}){0,6}(?:是|在于|为)(?=.+)/u;
const direct = /(?:已(?:经)?|可以|能够|能|可|足以|确实|事实)(?:被)?(?:确认|证实|证明|说明|表明|确定|明确|确立)/u;

function stageOf(s, topic) {
    const hit = stagePredicate.exec(s);
    if (hit) {
        const [, polarity, predicate] = hit;
        const subject = s.slice(0, hit.index);
        if (denied.test(subject) || limitVerb.test(subject)) return null;
        const kind = polarity.startsWith('已') ? 'observed' : 'limit';
        if (predicate.startsWith('进入')) return [kind, 'clinical-entry'];
        if (/同行|发表/u.test(predicate)) return [kind, 'publication'];
        if (predicate.endsWith('证据')) return [kind, 'human'];
        const target = predicate + (stageTopic.test(subject) ? subject : topic);
        if (/人体|患者|人群|临床/u.test(target)) return [kind, 'human-test'];
        if (/独立|外部|队列/u.test(target)) return [kind, 'replication'];
        if (/实验|动物/u.test(target)) return [kind, 'lab'];
        if (/^(?:尚|仍)?$/u.test(subject) || /(?:研究|结果|效果|疗效|证据|安全性|分析|结论)(?:尚|仍|还|目前)?$/u.test(subject))
            return [kind, 'verification'];
    }
    const review = /同行(?:评审|评议|审核)(?:还|仍|尚)?(未|没有|已(?:经)?)(?:完成|结束|通过)$/u.exec(s);
    if (review && !denied.test(s.slice(0,review.index)))
        return [review[1].startsWith('已') ? 'observed' : 'limit', 'publication'];
    const boundary = preprint.exec(s);
    if (!boundary) return null;
    const prefix = s.slice(0,boundary.index);
    if (denied.test(prefix)) return null;
    return /曾|过去|此前/u.test(prefix) ? null : ['limit','publication'];
}

// Attribution is evaluated on the enclosing clause, not a character window.
// A stance must cover this quotation. Approval of another object or a
// third-party repetition is not authorial adoption. A denial takes priority.
const quotation = /“[^”]*”|‘[^’]*’|「[^」]*」|『[^』]*』|"[^"\n]*"/gu;
const stance = /^(?:我们?|本[文刊]|笔者)?(?:也|仍|明确|完全|一致)*(并不|不再|不|未曾|未|没有|拒绝)?(?:认同|同意|赞[同成]|认可|接受|支持|采纳)(.*)$/u;
const opinion = /(?:[观论]点|主张|判断|说法|结论|意见|表述|说明|看法|评[估价]|解释|建议|[这此该]句[话]?)$/u;
const disavow = /(?:不|未|没有|反对|否认|质疑|拒绝|放弃|仅(?:作|为)?(?:转述|引用)|是否|如果|(?:此前|曾经|原先))/u;
const speaker = /我们?|本[文刊]|笔者/u;
// Three states matter: a neutral mention must not revoke an earlier
// endorsement, but an explicit rejection of the quote must.
function attribution(clause, after) {
    if (!clause || repudiation.test(clause)) return null;
    // A demonstrative topic can precede the speaker ("this view, we endorse").
    if (after) clause = clause.replace(/^(?:这|那)?(?:正)?是(我们?|本[文刊]|笔者)(.+?)的/u,'$1$2这一');
    const actor = speaker.exec(clause);
    if (after && actor?.index && opinion.test(clause.slice(0,actor.index)))
        clause = clause.slice(actor.index)+clause.slice(0,actor.index);
    const endorsed = stance.exec(clause);
    if (endorsed) {
        const target = endorsed[2];
        const intent = endorsed[1] ? 'decline' : 'adopt';
        if (!target) return intent;
        // Negation before the verb changes the stance. A character in a
        // noun modifying the object does not, unless the object is contrasted.
        if (/不是|而非|并不|是否|反对|否认/u.test(target)) return null;
        if (after && !/^(?:这|此|该|上述|前述)/u.test(target)) return null;
        return opinion.test(target) || /^(?:以下|如下|这一点|这句话)$/u.test(target) ? intent : null;
    }
    if (after || disavow.test(clause) || /(?:声称|宣称|据说|传言|转述)/u.test(clause)) return null;
    if (actor?.index===0 && /与.+一致$/u.test(clause) && opinion.test(clause.split('与')[0])) return 'adopt';
    return /(?:(?:结论|判断|意见|观点)[是为]|(?:作者|原文|论文)(?:明确)?(?:指出|强调|重申)|更正(?:为)?)$/u.test(clause) ? 'adopt' : null;
}
function attributed(item) {
    const stripped = item.replace(quotation, (quoted, offset, input) => {
        const before = input.slice(0,offset).trimEnd().replace(/[:，,]$/u,'');
        const left = before.split(/[,;:。!?\n“”‘’「」『』"]/u).pop().trim();
        const following = input.slice(offset+quoted.length).replace(/^[\s,]+/u,'');
        const [first,second] = following.split(/[,;:。!?\n“”‘’「」『』"]/u,2);
        if (/^(?:吗|么)?\?/u.test(following)) return '§';
        const right = second && following[first.length]===',' && opinion.test(first) ?
            first.trim()+second.trim() : first.trim();
        const adopted = (attribution(right,true) || attribution(left,false)) === 'adopt';
        if (!adopted || repudiation.test(right) || /^(?:我们?|本[文刊]|笔者)?(?:并不|不予|反对|拒绝|不同意)/u.test(right))
            return '§';
        return '\n'+quoted.slice(1,-1)+'\n';
    });
    const uncertain = /[“”‘’「」『』]/u.test(stripped) || (!repudiation.test(stripped) &&
        /^\s*§(?:\s*[,和与或]\s*§|\s*(?:[。.!]|$)|是.{1,8}原意)/u.test(stripped));
    return {stripped, uncertain};
}

// Identify an outcome, not the incidental occurrence of a word such as
// "risk". A different measurement with its own explanation is independent.
function differentOutcome(previous, s, predicate) {
    if (!previous || !predicate) return false;
    const topic = s.slice(0,predicate.index).replace(/的$/u,'');
    if (!topic || !/风险/u.test(previous)) return false;
    return !/风险/u.test(topic) && /(?:量|时长|时间|人数|日期)(?:增[加长]|减[少短]|变化|不同)?$/u.test(topic);
}
function assertsAssociation(s) {
    const match = correlation.exec(s);
    if (!match || denied.test(s) || openQuestion.test(s) || /[?§]/u.test(s)) return false;
    const lead = s.slice(0,match.index);
    // A missing or merely queried association is not evidence of one.
    return !limitVerb.test(lead) &&
        !/(?:没有|未能?|不曾|没)(?:曾)?(?:观察到|发现|证实|看到|显示).{0,8}$/u.test(lead) &&
        !/(?:未|没有|不存在|无|缺乏)(?:能|曾)?(?:观察到|发现|见到|显示|看出)?(?:任何|显著|明确|明显)?$/u.test(lead);
}

// A causal topic is not an assertion. Bind the topic before looking for
// evidence: in topicalized Chinese the evidence often occurs in the answer.
const interrogative = /是否|能否|是不是|会不会|可否|有无/u;
function causalInquiry(s) {
    const q = interrogative.exec(s);
    if (!q) return null;
    const topic = s.slice(q.index+q[0].length);
    return (causePredicate.test(topic) || causeTopic.test(topic) ||
        /(?:的原因|因果关系)/u.test(s)) ? q : null;
}
function answerKind(s, limit, embedded=false) {
    // Only a bare answer or a clause about evidence may inherit the question.
    // A different subject or an explicit trailing object blocks inheritance.
    const tail = limit || openAnswer.exec(s) ||
        /(?:足以|可以?|[能已]|已经)(?:[判确断]定|判断|确认|证明|断言|回答|证实)$/u.exec(s);
    if (!tail || tail.index+tail[0].length!==s.length) return null;
    const lead = s.slice(0,tail.index);
    if (denied.test(lead)) return null;
    if (!embedded) {
        const subject = lead.replace(/^(?:但|然而|对此|这个问题|这一点|我们|作者|团队)*/u,'')
            .replace(/(?:目前|暂时|现在|尚且|仍然|依然|还|尚|仍|也|便|就|并|暂|都|据此|仅凭此)*$/u,'');
        if (subject && !/(?:研究|数据|团队|证据|结果|材料|分析|设计|关联|相关性?)$/u.test(subject)) return null;
    }
    return limit || openAnswer.test(s) ? 'limit' : 'claim';
}

// Keep a fronted question alive only until its answer. Sharing an item
// does not let a later statement about timing inherit a causal object.
function assessItem(item) {
    const events = [];
    let associated = false, pending = '', topic = '', preceding, correction;
    const record = (kind, axis, position) => {
        // A correction can supersede only the proposition being corrected.
        if (correction && kind === 'limit' && position === correction.next &&
            (axis === correction.claim.axis || (axis === 'human-test' && correction.claim.axis === 'human')))
            correction.claim.kind = 'withdrawn';
        correction = null;
        preceding = {kind, axis, position};
        events.push(preceding);
    };
    const text = item.replace(/(?:^|[。!\n])(?:并非如此|错误(?:说法|示例)|误读)\s*:[^。!\n]*/gu, '§');
    // A contrast marker can occur *inside* a fronted causal predicate.
    const clauses = text.split(/[,;:。!\n]+|(?<=\?)|(?=但|然而)|(?<!原因|起因|成因|因果关系)(?=却)/u);
    for (const [i, part] of clauses.entries()) {
        const s = part.trim().replace(/(?:没有人?|无人|并不|从未)否认/gu, '');
        if (!s) continue;
        if (pending && /^(?:答|回答|答复|回应|答案)$/u.test(s)) continue;
        const question = pending, subject = topic;
        pending = '';
        topic = stageTopic.test(s) ? s : '';
        if (s.includes('§')) { preceding = null; correction = null; }
        const inquiry = causalInquiry(s);
        if (s.includes('?')) {
            if (inquiry) pending = 'causal';
            if (associated && /能否/u.test(s) && causalQuestion.test(s)) pending = 'can-infer';
            continue;
        }
        if (question === 'can-infer' && /(?:答|回应).{0,3}否定/u.test(s)) {
            record('limit','causal',i);
            continue;
        }

        const limit = limitVerb.exec(s);
        const endpoint = person.exec(s);
        const inverse = causeTopic.exec(s);
        const cause = inverse || causePredicate.exec(s);
        const qualifies = limit && !denied.test(s.slice(0,limit.index));
        const rejectedReference = !endpoint && !cause && reference.test(s) && /不(?:支持|认可|是)|并非|拒绝|反对|驳回/u.test(s);
        const corrected = (repudiation.test(s) || rejectedReference) && !/(?:没有|并未|并非|不曾|不能)(?:撤|删|否定|推翻|驳斥)/u.test(s);
        if (corrected) {
            // Rejecting a proposition disagrees with its speaker. It is not
            // an affirmative statement of the opposite proposition.
            const self = cause || endpoint || /验证|预印本|临床|人体效果证据/u.test(s);
            if (!self && preceding && (reference.test(s) || /相反|并非如此/u.test(s))) {
                preceding.kind = preceding.kind === 'claim' ? 'withdrawn' : 'revoked';
            }
            preceding = null;
            continue;
        }
        if (/(?:更正|纠正|勘误)(?:为)?$/u.test(s) && !/未|没有/u.test(s)) {
            if (preceding?.kind === 'claim') correction = {claim:preceding,next:i+1};
            continue;
        }
        if (assertsAssociation(s) || (cause && qualifies && assertsAssociation(clauses[i+1] || ''))) associated = true;
        if (inquiry && assertsAssociation(s.slice(0,inquiry.index))) associated = true;
        if (openQuestion.test(s) && /人[体群类]|患者/u.test(s) && !cause &&
            (endpoint || /复现|验证|效果|疗效/u.test(s)) &&
            !stageOf(s.slice(0, s.search(openQuestion)), subject)) {
            if (openAnswer.test(s)) record('limit','human-test',i);
            else pending = 'human-test';
            continue;
        }

        if (endpoint) {
            if ((qualifies && limit.index < endpoint.index) ||
                (/(?:尚无|没有|缺乏)/u.test(s.slice(0,endpoint.index)) && /证据/u.test(s.slice(endpoint.index)))) {
                if (!endpoint[0].endsWith('无效')) record('limit','human',i);
            } else if (!limit && !denied.test(s.slice(0,endpoint.index))) record('claim','human',i);
            continue;
        }
        if (cause && (inquiry || associated || direct.test(s) || /观察性|因果/u.test(s))) {
            const prior = events.findLast(e => e.axis === 'causal' && e.kind === 'limit');
            if (prior && differentOutcome(clauses[prior.position],s,inverse)) continue;
            const prefix = s.slice(0,cause.index);
            const queried = inquiry || openQuestion.test(prefix);
            if (qualifies && associated && limit.index < cause.index) {
                const target = s.slice(limit.index+limit[0].length,cause.index);
                if (!/^(?:并非|不是)|不$/u.test(target)) record('limit','causal',i);
            } else if (queried) {
                const answer = answerKind(s,limit,true);
                if (associated && answer) record(answer,'causal',i);
                else pending = 'causal';
            } else if (!limit && !denied.test(s) && (inverse || !cause[0].startsWith('因果') || direct.test(s))) {
                record('claim','causal',i);
            }
            continue;
        }
        const stage = stageOf(s,subject);
        if (stage) {
            const [kind,axis] = stage;
            if (kind === 'limit') record(kind,axis,i);
            else {
                const previous = events.findLast(e => e.kind === 'limit' && e.axis === axis);
                if (previous) previous.kind = 'revoked';
            }
        } else if (question === 'human-test' && openAnswer.test(s)) {
            record('limit','human-test',i);
        } else if ((question === 'causal' || question === 'can-infer' || question === 'evidence') && associated) {
            const answer = answerKind(s,qualifies ? limit : null);
            if (answer) record(answer,'causal',i);
            else if (question !== 'evidence' && assertsAssociation(s) && !limit && !direct.test(s)) pending = 'evidence';
        } else if (preceding?.kind === 'limit' && direct.test(s) && !limit && !denied.test(s)) {
            const rest = s.slice(direct.exec(s).index+direct.exec(s)[0].length);
            if (!rest || (preceding.axis==='human' && /^(?:有效|无效)$/.test(rest)))
                record('claim',preceding.axis,i);
        }
    }
    return events;
}

function assessResearchBoundary(text) {
    if (typeof text !== 'string' || !text.trim()) return {decision:'reject', reason:'missing-text'};
    // Keep explicitly different studies apart even in a single paragraph.
    const sections = prose(text).split(/^#{1,6}\s+.*$|(?=另一[个项篇组份种]?(?:研究|试验|项目|论文|药物))/gm);
    let limited = false;
    let review = false;
    for (const [index,item] of sections.entries()) {
        if (!item.trim()) continue;
        const {stripped, uncertain} = attributed(item);
        const events = assessItem(stripped);
        const conflict = events.find(e => e.kind === 'claim' || e.kind === 'revoked');
        if (conflict) return {decision:'reject',reason:conflict.kind,axis:conflict.axis,section:index,clause:conflict.position};
        if (events.some(e => e.kind === 'limit')) limited = true;
        if (uncertain) review = true;
    }
    if (review) return {decision:'review',reason:'unresolved-attribution'};
    return limited ? {decision:'accept',reason:'explicit-limit'} : {decision:'reject',reason:'no-supported-limit'};
}
function hasResearchBoundary(text) {
    return assessResearchBoundary(text).decision === 'accept';
}

test('research evidence caveats retain explicit limits instead of requiring one daily wording', () => {
    for (const text of ['尚未进入临床', '预印本', '未经过验证', '没有人体效果证据', '没有经过同行专家审核', '目前还不能说明对人有效', '动物实验不能证明对人有效']) {
        assert.ok(hasResearchBoundary(text), text);
    }
});

test('missing caveats and opposite human-efficacy claims cannot satisfy the evidence contract', () => {
    for (const text of ['', '效果值得关注', '已经说明对人有效', '已经证明对人有效', '不能说明对人无效', '不能证明对人有效的担忧已被推翻', '不能说明对人有效是一种误解', '已经验证有效', '研究有 10 只小鼠']) {
        assert.ok(!hasResearchBoundary(text), text);
    }
});

test('association requires an explicit, non-inverted causal limitation', () => {
    const limit = '观察性研究只能说明关联，不能确认步行本身就是降低风险的原因';
    assert.ok(hasResearchBoundary(limit + '。'));
    assert.ok(hasResearchBoundary('报告了相关性。' + limit + '；仍需核对数据。'));
    for (const claim of [
        '观察性研究只能说明关联。',
        '观察性研究不能确认步行本身就是降低风险的原因。',
        limit.replace('不能确认', '已经确认') + '。',
        limit.replace('步行', '并非步行') + '。',
        limit.replace('就是', '不是') + '。',
        '并非' + limit + '。',
        limit + '？',
        limit + '的说法已被推翻。',
    ]) assert.ok(!hasResearchBoundary(claim), claim);
});

test('a quoted, questioned or reversed caveat is not evidence', () => {
    const limit = '观察性研究只能说明关联，不能确认步行本身就是降低风险的原因';
    for (const claim of [
        '并非没有人体效果证据。', '并非不能说明对人有效。', '不能证明对人有效吗？',
        '这不是预印本，已经正式发表。', '未成年人已被验证有效。', '研究未披露资金来源，结果已经验证。',
        '尚未进入临床的说法不成立。', '不能证明对人有效，这一说法已被推翻。',
        limit + '。\n该说法已被推翻。', limit + '。\n\n上述结论不成立。',
        limit + '；但事实表明步行就是降低风险的原因。', '非预印本。',
        limit + '；事实并非如此。', limit + '。实际上正好相反。', '尚未进入临床？',
        '没有人体效果证据的说法是不实的。', '### 尚未进入临床', '报告 https://example.invalid/预印本',
        limit + '；该说法不成立。', limit + '。实际上已证实步行有因果效果。',
        limit + '；但已证实步行就是降低风险的原因。', limit + '。这个结论是错误的。',
    ]) assert.ok(!hasResearchBoundary(claim), claim);
    assert.ok(!hasResearchBoundary('这是一篇预印本。\n' + limit + '；实际正好相反。'));
    assert.ok(hasResearchBoundary('已证实可在实验条件下重复，但尚未在人体中验证。'));
    assert.ok(hasResearchBoundary('能否在人体复现，尚待临床验证。'));
    assert.ok(hasResearchBoundary('尚未在患者中验证能否提前发现。'));
    assert.ok(hasResearchBoundary('据 [论文预印本](https://example.invalid)，仍待评审。'));
});

test('latest aligned edition keeps its body and section order across daily rollover', () => {
    const date = fs.readdirSync(path.join(root, 'daily')).filter(file => /^\d{4}-\d{2}-\d{2}\.md$/.test(file)).sort().at(-1).slice(0, 10);
    const raw = read(`daily/${date}.md`).trim();
    assert.equal(body(read(`content/cn/${date.slice(0, 7)}/${date}.md`)), raw);
    assert.equal(body(read('content/cn/_index.md')), raw);
    const topics = [...raw.matchAll(/^### (\d+)\. (.+)$/gm)];
    const count = Number(raw.match(/今日焦点 TOP (\d+)/)?.[1]);
    assert.ok(count > 0 && count <= 10);
    assert.deepEqual(topics.map(match => Number(match[1])), Array.from({ length: count }, (_, index) => index + 1));
    assert.ok(topics.every(match => !match[2].includes('](')));
    const sections = [...raw.matchAll(/^## \*\*(.+)\*\*$/gm)].map(match => match[1]);
    const allowed = ['今日摘要', `🔥 今日焦点 TOP ${count}`, '⚡ 产品与功能更新', '🧪 前沿研究', '◎ 行业变化与个人影响', '⌘ 开源 TOP 项目', '◉ 社媒精选', '😄 AI趣闻', '❓ 相关问题'];
    const positions = sections.map(section => allowed.indexOf(section));
    assert.deepEqual(sections.slice(0, 2), allowed.slice(0, 2));
    assert.ok(positions.every((position, index) => position >= 0 && (index === 0 || position > positions[index - 1])));
    assert.doesNotMatch(raw, /快速导航|今日可引用要点|趋势预测/);
    assert.doesNotMatch(raw, /^来源类型[:：]|^证据阶段[:：]|^可信度[:：]/m);
    assert.doesNotMatch(raw, /^\*\*[^\n]+\*\*(?:\s*\[[^\n]+)?[。.]?\s*$/m);
    assert.ok(hasResearchBoundary(raw), 'missing explicit research evidence limit');
});

test('every latest news item has prose and an inline source without freezing daily facts', () => {
    const file = fs.readdirSync(path.join(root, 'daily')).filter(file => /^\d{4}-\d{2}-\d{2}\.md$/.test(file)).sort().at(-1);
    const raw = read(`daily/${file}`);
    const items = raw.split(/^### .+\n/gm).slice(1);
    assert.ok(items.length > 0);
    for (const item of items) {
        const paragraphs = item.split(/\n\s*\n/).map(value => value.trim()).filter(value => value && !/^(?:#|---|\[?!\[)/.test(value));
        assert.ok(paragraphs.some(value => value.length >= 30 && /\[[^\]]+\]\(https?:\/\//.test(value)), 'each item needs actual prose with an inline source');
    }
    assert.doesNotMatch(raw, /BIOAI_REF_\d+/);
    assert.doesNotMatch(raw, /^关键词[:：]|^学到什么[:：]/m);
});

test('all report kinds and archives use one restrained reader and masthead', () => {
    const css = read('assets/css/bioai-reader.css');
    for (const file of ['layouts/_default/single.html', 'layouts/docs/single.html', 'layouts/docs/list.html']) {
        const template = read(file);
        assert.match(template, /class="bio-reader /);
        assert.match(template, /partial "custom\/report-masthead.html"/);
    }
    assert.match(css, /\.bio-reader \.content\s*\{[^}]*font-size: 17px/s);
    assert.match(css, /\.bio-reader \.content h3\s*\{[^}]*font-size: 19px/s);
    assert.match(css, /\.bio-reader \.content strong\s*\{[^}]*color: inherit/s);
    assert.match(css, /Only the opening summary is prose/);
    assert.doesNotMatch(css, /font-size:[^;\n]*vw|letter-spacing:\s*-/);
});
