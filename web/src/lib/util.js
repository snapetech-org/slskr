import { useSyncExternalStore } from 'react';

export const EXPERIENCE_PREFERENCES_STORAGE_KEY = 'slskr:experience-preferences:v1';

const supportedRegionalFormats = '|system|es|zh-CN|hi-IN|de|ja|fr|pt-BR|ar|ko|zh-TW|vi|id|it|nl|pl|pt-PT|ru|uk|tr|cs|hu|sv|da|nb|bg|fa|he|th|ms|bn|az|kk|uz|';
const listeners = new Set();

const readRegionalFormat = () => {
  try {
    const stored = window.localStorage.getItem(EXPERIENCE_PREFERENCES_STORAGE_KEY);
    if (stored && stored.length > 64 * 1024) return 'system';
    const value = JSON.parse(stored)?.regionalFormat;
    return supportedRegionalFormats.includes('|' + value + '|') ? value : 'system';
  } catch {
    return 'system';
  }
};

let activeRegionalFormat = readRegionalFormat();
const notifyRegionalFormatChange = () => listeners.forEach((listener) => listener());

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key !== EXPERIENCE_PREFERENCES_STORAGE_KEY && event.key !== null) return;
    activeRegionalFormat = readRegionalFormat();
    notifyRegionalFormatChange();
  });
}

export const setRegionalFormatPreference = (value) => {
  if (!supportedRegionalFormats.includes('|' + value + '|')) return;
  activeRegionalFormat = value;
  notifyRegionalFormatChange();
};

export const useRegionalFormat = () =>
  useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
    () => activeRegionalFormat,
    () => 'system',
  );

export const getRegionalLocale = () =>
  activeRegionalFormat === 'system' ? undefined : activeRegionalFormat;

export const formatRegionalNumber = (value, options) => {
  if (value === undefined || value === null) return value;
  if (typeof value === 'string' && value.trim() === '') return value;
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return value;
  return new Intl.NumberFormat(getRegionalLocale(), options).format(numericValue);
};

export const formatRegionalFixedNumber = (value, fractionDigits = 1) => {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return '—';
  return new Intl.NumberFormat(getRegionalLocale(), {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(numericValue);
};

export const formatRegionalCompactNumber = (
  value,
  { smallMaximumFractionDigits = 20, compactFractionDigits = 1 } = {},
) => {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return '—';
  const absoluteValue = Math.abs(numericValue);
  return new Intl.NumberFormat(getRegionalLocale(), {
    notation: 'compact',
    maximumFractionDigits: absoluteValue >= 1_000
      ? compactFractionDigits
      : smallMaximumFractionDigits,
  }).format(numericValue);
};

export const formatRegionalDateTime = (value) =>
  new Date(value).toLocaleString(getRegionalLocale());

export const formatRegionalDate = (value) =>
  new Date(value).toLocaleDateString(getRegionalLocale());

export const formatRegionalTime = (value, options) => {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return 'Invalid Date';
  return options
    ? new Intl.DateTimeFormat(getRegionalLocale(), options).format(date)
    : date.toLocaleTimeString(getRegionalLocale());
};

export const formatRegionalCompactDateTime = (value) =>
  new Intl.DateTimeFormat(getRegionalLocale(), {
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    month: 'numeric',
  }).format(value);

export const formatRegionalRelativeTime = (value, { now = Date.now() } = {}) => {
  const date = value instanceof Date ? value : new Date(value);
  const nowTimestamp = new Date(now).getTime();
  if (Number.isNaN(date.getTime()) || !Number.isFinite(nowTimestamp)) return 'Invalid Date';
  const seconds = (date.getTime() - nowTimestamp) / 1_000;
  const units = [
    ['year', 31_536_000],
    ['month', 2_592_000],
    ['day', 86_400],
    ['hour', 3_600],
    ['minute', 60],
    ['second', 1],
  ];
  let unitIndex = units.findIndex(([, unitSeconds]) => Math.abs(seconds) >= unitSeconds);
  if (unitIndex < 0) unitIndex = units.length - 1;
  let [unit, duration] = units[unitIndex];
  let amount = Math.round(seconds / duration);
  if (Math.abs(amount) >= 60 && unitIndex > 0) {
    unitIndex -= 1;
    [unit, duration] = units[unitIndex];
    amount = Math.round(seconds / duration);
  }
  return new Intl.RelativeTimeFormat(getRegionalLocale(), { numeric: 'auto' })
    .format(amount, unit);
};

export const formatSeconds = (seconds) => {
  if (seconds === undefined) return '';
  const numericSeconds = Number(seconds);
  if (!Number.isFinite(numericSeconds)) return '—';
  const totalSeconds = Math.max(0, Math.floor(numericSeconds));
  const formatPart = (value) => new Intl.NumberFormat(getRegionalLocale(), {
    maximumFractionDigits: 0,
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(value);
  const hours = Math.floor(totalSeconds / 3_600);
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const remainder = totalSeconds % 60;
  return hours > 0
    ? `${formatPart(hours)}:${formatPart(minutes)}:${formatPart(remainder)}`
    : `${formatPart(Math.floor(totalSeconds / 60))}:${formatPart(remainder)}`;
};

export const formatBytesAsUnit = (bytes, unit, decimals = 2) => {
  if (unit === 'B') return bytes + ' ' + unit;

  const k = 1_024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = { EB: 6, GB: 3, KB: 1, MB: 2, PB: 5, TB: 4, YB: 8, ZB: 7 };

  return Number.parseFloat((bytes / k ** sizes[unit]).toFixed(dm));
};

export const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return `${formatRegionalNumber(0)} B`;

  const k = 1_024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const index = Math.floor(Math.log(bytes) / Math.log(k));
  const rounded = Number.parseFloat((bytes / k ** index).toFixed(dm));
  return `${formatRegionalNumber(rounded, { maximumFractionDigits: dm })} ${sizes[index]}`;
};

export const formatBytesFixed = (bytes, decimals = 1) => {
  if (bytes === 0) return `${formatRegionalNumber(0)} B`;
  const k = 1_024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const index = Math.floor(Math.log(bytes) / Math.log(k));
  return `${formatRegionalFixedNumber(bytes / k ** index, dm)} ${sizes[index]}`;
};

export const formatSpeed = (bytesPerSecond, decimals = 1) => {
  if (!bytesPerSecond || bytesPerSecond === 0) return `${formatRegionalNumber(0)} B/s`;
  return `${formatBytes(bytesPerSecond, decimals)}/s`;
};

export const formatWait = (seconds) => {
  if (!seconds || seconds === 0) return `${formatRegionalNumber(0)}s`;
  if (seconds < 60) return `${formatRegionalNumber(Math.round(seconds))}s`;
  return `${formatRegionalFixedNumber(seconds / 60, 1)}m`;
};

export const formatDate = (date) => {
  return formatRegionalDateTime(date);
};

export const truncate = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

export const getFileName = (fullPath) => {
  return fullPath.split('\\').pop().split('/').pop();
};

export const getExtension = (fullPath) => {
  if (!fullPath) return '';
  const name = getFileName(fullPath);
  const dot = name.lastIndexOf('.');
  if (dot < 0 || dot === name.length - 1) return '';
  return name.slice(dot + 1).toLowerCase();
};

export const getDirectoryName = (fullPath) => {
  let path = fullPath;

  if (path.lastIndexOf('\\') > 0) {
    path = path.slice(0, Math.max(0, path.lastIndexOf('\\')));
  }

  if (path.lastIndexOf('/') > 0) {
    path = path.slice(0, Math.max(0, path.lastIndexOf('/')));
  }

  return path;
};

export const formatAttributes = ({
  bitRate,
  isVariableBitRate,
  bitDepth,
  sampleRate,
}) => {
  const isLossless = Boolean(sampleRate) && Boolean(bitDepth);

  if (isLossless) {
    return `${formatRegionalNumber(bitDepth, { maximumFractionDigits: 0 })}/${formatRegionalNumber(sampleRate / 1_000, { maximumFractionDigits: 1 })}kHz`;
  }

  if (isVariableBitRate) {
    return `${formatRegionalNumber(bitRate, { maximumFractionDigits: 0 })} Kbps, VBR`;
  }

  return bitRate ? `${formatRegionalNumber(bitRate, { maximumFractionDigits: 0 })} Kbps` : '';
};

export const sleep = (milliseconds) => {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
};

/* https://www.npmjs.com/package/js-file-download
 *
 * Copyright 2017 Kenneth Jiang
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
 * documentation files (the "Software"), to deal in the Software without restriction, including without limitation
 * the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or substantial portions
 * of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED
 * TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
 * THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
 * CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
 * DEALINGS IN THE SOFTWARE
 */
export const downloadFile = (data, filename, mime) => {
  const blob = new Blob([data], { type: mime || 'application/octet-stream' });
  // eslint-disable-next-line no-negated-condition
  if (typeof window.navigator.msSaveBlob !== 'undefined') {
    // IE workaround for "HTML7007: One or more blob URLs were
    // revoked by closing the blob for which they were created.
    // These URLs will no longer resolve as the data backing
    // the URL has been freed."
    window.navigator.msSaveBlob(blob, filename);
  } else {
    const blobURL = window.URL.createObjectURL(blob);
    const temporaryLink = document.createElement('a');
    temporaryLink.style.display = 'none';
    temporaryLink.href = blobURL;
    temporaryLink.setAttribute('download', filename);

    // Safari thinks _blank anchor are pop ups. We only want to set _blank
    // target if the browser does not support the HTML5 download attribute.
    // This allows you to download files in desktop safari if pop up blocking
    // is enabled.
    if (typeof temporaryLink.download === 'undefined') {
      temporaryLink.setAttribute('target', '_blank');
    }

    document.body.append(temporaryLink);
    temporaryLink.click();
    temporaryLink.remove();
    window.URL.revokeObjectURL(blobURL);
  }
};
