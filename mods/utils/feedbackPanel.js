export function readText(value) {
    if (typeof value === 'string') return value.trim();
    const text = value?.content || value?.simpleText;
    if (typeof text === 'string') return text.trim();
    if (Array.isArray(value?.runs)) return value.runs.map(run => run?.text ?? '').join('').trim();
    return '';
}

export function dismissalReasons(dismissal) {
    if (!Array.isArray(dismissal?.reasons)) return [];
    return dismissal.reasons.flatMap(row => {
        const reason = row?.dismissalReasonTextRenderer ?? row?.dismissalReasonRenderer ??
            row?.feedbackReasonRenderer ?? row;
        const title = [reason?.title, reason?.reasonText, reason?.text, reason?.label, reason?.reason]
            .map(readText).find(Boolean);
        const token = reason?.feedback?.feedbackEndpoint?.feedbackToken ?? reason?.token ??
            reason?.feedbackToken ?? reason?.feedbackEndpoint?.feedbackToken;
        return title && typeof token === 'string' && token.trim() ? [{ title, token }] : [];
    });
}

export function findFeedbackPanelAction(response, labels) {
    const normalize = value => value?.normalize('NFKC').replace(/[‘’]/g, "'").trim().toLowerCase();
    const expected = new Set(labels.map(normalize).filter(Boolean));
    const rows = response?.content?.engagementPanelSectionListRenderer?.content?.listViewModel?.listItems;
    if (!Array.isArray(rows)) return;
    const matches = rows.map(row => row?.listItemViewModel).filter(item => {
        return expected.has(normalize(readText(item?.title)));
    });
    if (matches.length === 1) return matches[0].rendererContext?.commandContext?.onTap?.innertubeCommand;
}
