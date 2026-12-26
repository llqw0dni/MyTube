import assert from 'node:assert/strict';
import test from 'node:test';
import { dismissalReasons, findFeedbackPanelAction } from './feedbackPanel.js';

const row = (content, innertubeCommand) => ({ listItemViewModel: {
    title: { content },
    rendererContext: { commandContext: { onTap: { innertubeCommand } } },
} });
const panel = (...listItems) => ({ content: { engagementPanelSectionListRenderer: {
    content: { listViewModel: { listItems } },
} } });
const notInterested = row('Not interested', { feedbackEndpoint: { feedbackToken: 'test-token' } });
const channelDialog = { clickTrackingParams: 'fixture', openPopupAction: { popup: {} } };
const channel = row('Don’t recommend channel', channelDialog);

test('selects the native channel confirmation without relying on token position', () => {
    assert.equal(findFeedbackPanelAction(panel(channel, notInterested), ["Don't recommend channel"]), channelDialog);
    assert.deepEqual(findFeedbackPanelAction(panel(channel, notInterested), ['Not interested']),
        { feedbackEndpoint: { feedbackToken: 'test-token' } });
});

test('missing or ambiguous actions never fall back to another feedback command', () => {
    assert.equal(findFeedbackPanelAction(panel(notInterested), ["Don't recommend channel"]), undefined);
    assert.equal(findFeedbackPanelAction(panel(channel, channel), ["Don't recommend channel"]), undefined);
});

test('dismissal buttons retain the provider label and matching token across layouts', () => {
    const reasons = [
        { title: { runs: [{ text: 'Already ' }, { text: 'watched' }] }, token: 'first' },
        { dismissalReasonRenderer: { reasonText: { content: 'Not for me' }, feedbackToken: 'second' } },
        { text: { simpleText: 'Other' }, feedbackEndpoint: { feedbackToken: 'third' } },
    ];
    assert.deepEqual(dismissalReasons({ reasons }), [
        { title: 'Already watched', token: 'first' },
        { title: 'Not for me', token: 'second' },
        { title: 'Other', token: 'third' },
    ]);
});

test('missing labels or tokens never produce blank or unbound buttons', () => {
    assert.deepEqual(dismissalReasons({ reasons: [
        null, { title: {}, token: 'a' }, { title: '  ', token: 'b' },
        { title: 'Missing token' }, { title: 'Empty token', token: '' },
    ] }), []);
    assert.deepEqual(dismissalReasons(undefined), []);
});

test('Shield TV dismissalReasonTextRenderer pairs each text run with its own feedback endpoint', () => {
    const row = (text, feedbackToken) => ({ dismissalReasonTextRenderer: {
        text: { runs: [{ text }] },
        feedback: { feedbackEndpoint: { feedbackToken } },
    } });
    assert.deepEqual(dismissalReasons({ reasons: [row('First reason', 'a'), row('Second reason', 'b')] }), [
        { title: 'First reason', token: 'a' },
        { title: 'Second reason', token: 'b' },
    ]);
});
