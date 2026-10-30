'use strict';
'require view';
'require fs';
'require ui';

/* One button to switch the SoftEther VPN server and its WAN port */
const toggle = '/usr/libexec/haku-vpn-toggle';

return view.extend({
	load() {
		return fs.exec_direct(toggle, ['status']).then((out) => out.trim());
	},

	render(state) {
		const on = state === 'on';
		const label = E('strong', {}, on ? _('Running, TCP 5555 open') : _('Stopped, TCP 5555 closed'));
		const btn = E('button', {
			class: on ? 'cbi-button cbi-button-reset' : 'cbi-button cbi-button-apply',
			click: ui.createHandlerFn(this, () => {
				const want = on ? 'off' : 'on';
				return fs.exec_direct(toggle, [want]).then(() => window.location.reload());
			})
		}, on ? _('Turn off') : _('Turn on'));

		return E([], [
			E('h2', {}, _('VPN Server')),
			E('div', { class: 'cbi-section' }, [
				E('p', {}, [_('SoftEther VPN server: '), label]),
				E('p', { class: 'cbi-section-descr' },
					_('Turning it off stops the server, keeps it off after reboot and closes TCP 5555 on the WAN.')),
				btn
			])
		]);
	},

	handleSave: null,
	handleSaveApply: null,
	handleReset: null
});
