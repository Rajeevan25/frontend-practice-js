/**
 * debounce.js
 *
 * Creates a debounced function that delays invoking `fn` until after `wait` milliseconds
 * have elapsed since the last time the debounced function was invoked.
 * Supports `leading` (call at the start) and `trailing` (call at the end) options,
 * and provides `cancel()` and `flush()` methods on the returned function.
 *
 * Usage:
 *   const debounced = debounce(fn, 200, { leading: false, trailing: true });
 *   debounced.cancel();
 *   debounced.flush();
 *
 * @param {Function} fn - Function to debounce
 * @param {number} wait - Milliseconds to wait
 * @param {Object} [options] - { leading: boolean, trailing: boolean }
 * @returns {Function} debounced function with .cancel() and .flush()
 */
export default function debounce(fn, wait = 0, options = {}) {
    if (typeof fn !== 'function') throw new TypeError('Expected a function');

    const leading = !!options.leading;
    const trailing = options.trailing !== false;

    let timerId = null;
    let lastArgs = null;
    let lastThis = null;
    let result;

    function invoke() {
        const res = fn.apply(lastThis, lastArgs);
        lastArgs = lastThis = null;
        result = res;
        return res;
    }

    function startTimer() {
        timerId = setTimeout(timerExpired, wait);
    }

    function timerExpired() {
        timerId = null;
        if (trailing && lastArgs) {
            invoke();
        } else {
            lastArgs = lastThis = null;
        }
    }

    function debounced(...args) {
        lastArgs = args;
        lastThis = this;
        const callNow = leading && !timerId;

        if (!timerId) {
            startTimer();
        } else {
            // reset timer for trailing calls
            clearTimeout(timerId);
            startTimer();
        }

        if (callNow) {
            return invoke();
        }

        return result;
    }

    debounced.cancel = function () {
        if (timerId) {
            clearTimeout(timerId);
            timerId = null;
        }
        lastArgs = lastThis = null;
    };

    debounced.flush = function () {
        if (timerId) {
            clearTimeout(timerId);
            timerId = null;
            if (lastArgs) return invoke();
        }
        return result;
    };

    return debounced;
}