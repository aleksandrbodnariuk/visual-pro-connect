// Delivery to a recipient's device is not tracked; only persisted sends and reads are known.
export function messageReceipt(read?: boolean): 'sent' | 'read' {
  return read === true ? 'read' : 'sent';
}