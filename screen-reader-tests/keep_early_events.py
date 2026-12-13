

# Added to the speech client of the container. The client registers the callback of a message after the server has accepted the message, and drops
# every event that arrives before that. Orca reads a page phrase by phrase, each one started by the "end" event of the one before, so one dropped event
# ends the reading for good. This handler keeps the early events and hands them over when the callback is registered.
class _KeepingCallbackHandler(_CallbackHandler):

    def __init__(self, client_id):
        super().__init__(client_id)
        self._early = {}

    def __call__(self, msg_id, client_id, type, **kwargs):
        with self._lock:
            if client_id == self._client_id and msg_id not in self._callbacks:
                self._early.setdefault(msg_id, []).append((client_id, type, kwargs))
                return
        super().__call__(msg_id, client_id, type, **kwargs)

    def add_callback(self, msg_id, callback, event_types):
        super().add_callback(msg_id, callback, event_types)
        with self._lock:
            early = self._early.pop(msg_id, [])
        for client_id, type, kwargs in early:
            super().__call__(msg_id, client_id, type, **kwargs)


_CallbackHandler = _KeepingCallbackHandler
