const rtc = require('rtc');
const Peer = require('@instun/rtc-dc');

module.exports = function listen({ port, key, cert }, callback) {
    const listener = new rtc.RTCListener({
        certPem: cert,
        keyPem: key,
        maxMessageSize: 16384
    });

    listener.on('connection', function (ev) {
        const connection = ev.peerConnection;
        const { remoteAddress, remotePort } = ev.request;

        connection.addEventListener("datachannel", function (dcEv) {
            let peer = new Peer({
                channel: dcEv.channel,
                connection
            });

            peer.remoteAddress = remoteAddress;
            peer.remotePort = remotePort;

            callback(peer);
        });
    });

    listener.listen(port);

    return listener;
};
