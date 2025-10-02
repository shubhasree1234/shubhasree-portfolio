import { EventEmitter } from 'events';

// This is a simple event emitter that can be used to broadcast
// Firebase errors to a listener component.
export const errorEmitter = new EventEmitter();
