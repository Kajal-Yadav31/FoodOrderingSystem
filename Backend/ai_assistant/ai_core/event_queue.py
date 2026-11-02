import queue


Subscribers = {}

def subscribe(conversation_id):
    q = queue.Queue()

    if conversation_id not in Subscribers:
        Subscribers[conversation_id] = []

    Subscribers[conversation_id].append(q)
    return q


def unsubscribe(conversation_id, q):
    if conversation_id in Subscribers:
        Subscribers[conversation_id].remove(q)

        if not Subscribers[conversation_id]:
            del Subscribers[conversation_id]


def publish(conversation_id, event):
    if conversation_id in Subscribers:
        
        for q in Subscribers[conversation_id]:
            q.put(event)


DONE = {"type": "done"}