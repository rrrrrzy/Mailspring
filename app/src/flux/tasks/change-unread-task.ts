/* eslint no-unused-vars: 0*/
import _ from 'underscore';
import * as Attributes from '../attributes';
import { ChangeMailTask } from './change-mail-task';
import { localized } from '../../intl';
import { AttributeValues } from '../models/model';
import { Thread } from '../models/thread';
import { Message } from '../models/message';

function resolveUnreadWriteRetries(): number {
  if (typeof AppEnv === 'undefined' || !AppEnv.config) {
    return 3;
  }
  const raw = AppEnv.config.get('core.reading.unreadWriteRetries');
  if (raw === undefined || raw === null) {
    return 3;
  }
  const n = Number(raw);
  if (!Number.isFinite(n)) {
    return 3;
  }
  return Math.max(0, Math.min(8, Math.floor(n)));
}

export class ChangeUnreadTask extends ChangeMailTask {
  static attributes = {
    ...ChangeMailTask.attributes,

    unread: Attributes.Boolean({
      modelKey: 'unread',
    }),
    unreadWriteRetries: Attributes.Number({ modelKey: 'unreadWriteRetries' }),
  };

  unread: boolean;
  unreadWriteRetries?: number | null;

  constructor(
    data: AttributeValues<typeof ChangeUnreadTask.attributes> & {
      threads?: Thread[];
      messages?: Message[];
    } = {}
  ) {
    super(data);
  }

  willBeQueued() {
    super.willBeQueued();
    const retries = this.unreadWriteRetries;
    if (retries == null || !Number.isFinite(retries)) {
      this.unreadWriteRetries = resolveUnreadWriteRetries();
    } else {
      this.unreadWriteRetries = Math.max(0, Math.min(8, Math.floor(retries)));
    }
  }

  label() {
    return this.unread ? localized('Marking as unread') : localized('Marking as read');
  }

  description() {
    const count = this.threadIds.length;

    if (this.isUndo) {
      return localized(`Undoing changes`);
    }

    const newState = this.unread ? localized('Unread') : localized('Read');
    if (count > 1) {
      return localized(`Marked %@ threads as %@`, count, newState.toLocaleLowerCase());
    }
    return localized(`Marked as %@`, newState.toLocaleLowerCase());
  }

  createUndoTask() {
    const task = super.createUndoTask();
    task.unread = !this.unread;
    return task;
  }
}
