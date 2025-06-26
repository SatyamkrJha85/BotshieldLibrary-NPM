import et, { forwardRef as tt, createElement as De, useState as A, useRef as Oe, useEffect as ee } from "react";
var ge = { exports: {} }, ne = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ge;
function Ct() {
  if (Ge) return ne;
  Ge = 1;
  var i = et, y = Symbol.for("react.element"), j = Symbol.for("react.fragment"), d = Object.prototype.hasOwnProperty, m = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, C = { key: !0, ref: !0, __self: !0, __source: !0 };
  function P(D, n, h) {
    var p, b = {}, c = null, _ = null;
    h !== void 0 && (c = "" + h), n.key !== void 0 && (c = "" + n.key), n.ref !== void 0 && (_ = n.ref);
    for (p in n) d.call(n, p) && !C.hasOwnProperty(p) && (b[p] = n[p]);
    if (D && D.defaultProps) for (p in n = D.defaultProps, n) b[p] === void 0 && (b[p] = n[p]);
    return { $$typeof: y, type: D, key: c, ref: _, props: b, _owner: m.current };
  }
  return ne.Fragment = j, ne.jsx = P, ne.jsxs = P, ne;
}
var oe = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xe;
function _t() {
  return Xe || (Xe = 1, process.env.NODE_ENV !== "production" && function() {
    var i = et, y = Symbol.for("react.element"), j = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), C = Symbol.for("react.profiler"), P = Symbol.for("react.provider"), D = Symbol.for("react.context"), n = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), p = Symbol.for("react.suspense_list"), b = Symbol.for("react.memo"), c = Symbol.for("react.lazy"), _ = Symbol.for("react.offscreen"), l = Symbol.iterator, T = "@@iterator";
    function F(e) {
      if (e === null || typeof e != "object")
        return null;
      var r = l && e[l] || e[T];
      return typeof r == "function" ? r : null;
    }
    var w = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function O(e) {
      {
        for (var r = arguments.length, a = new Array(r > 1 ? r - 1 : 0), o = 1; o < r; o++)
          a[o - 1] = arguments[o];
        ve("error", e, a);
      }
    }
    function ve(e, r, a) {
      {
        var o = w.ReactDebugCurrentFrame, v = o.getStackAddendum();
        v !== "" && (r += "%s", a = a.concat([v]));
        var k = a.map(function(x) {
          return String(x);
        });
        k.unshift("Warning: " + r), Function.prototype.apply.call(console[e], console, k);
      }
    }
    var be = !1, ie = !1, je = !1, le = !1, we = !1, re;
    re = Symbol.for("react.module.reference");
    function J(e) {
      return !!(typeof e == "string" || typeof e == "function" || e === d || e === C || we || e === m || e === h || e === p || le || e === _ || be || ie || je || typeof e == "object" && e !== null && (e.$$typeof === c || e.$$typeof === b || e.$$typeof === P || e.$$typeof === D || e.$$typeof === n || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      e.$$typeof === re || e.getModuleId !== void 0));
    }
    function ce(e, r, a) {
      var o = e.displayName;
      if (o)
        return o;
      var v = r.displayName || r.name || "";
      return v !== "" ? a + "(" + v + ")" : a;
    }
    function z(e) {
      return e.displayName || "Context";
    }
    function L(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && O("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case d:
          return "Fragment";
        case j:
          return "Portal";
        case C:
          return "Profiler";
        case m:
          return "StrictMode";
        case h:
          return "Suspense";
        case p:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case D:
            var r = e;
            return z(r) + ".Consumer";
          case P:
            var a = e;
            return z(a._context) + ".Provider";
          case n:
            return ce(e, e.render, "ForwardRef");
          case b:
            var o = e.displayName || null;
            return o !== null ? o : L(e.type) || "Memo";
          case c: {
            var v = e, k = v._payload, x = v._init;
            try {
              return L(x(k));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var V = Object.assign, q = 0, de, H, G, ue, fe, me, ae;
    function xe() {
    }
    xe.__reactDisabledLog = !0;
    function Ne() {
      {
        if (q === 0) {
          de = console.log, H = console.info, G = console.warn, ue = console.error, fe = console.group, me = console.groupCollapsed, ae = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: xe,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        q++;
      }
    }
    function ke() {
      {
        if (q--, q === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: V({}, e, {
              value: de
            }),
            info: V({}, e, {
              value: H
            }),
            warn: V({}, e, {
              value: G
            }),
            error: V({}, e, {
              value: ue
            }),
            group: V({}, e, {
              value: fe
            }),
            groupCollapsed: V({}, e, {
              value: me
            }),
            groupEnd: V({}, e, {
              value: ae
            })
          });
        }
        q < 0 && O("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var B = w.ReactCurrentDispatcher, s;
    function u(e, r, a) {
      {
        if (s === void 0)
          try {
            throw Error();
          } catch (v) {
            var o = v.stack.trim().match(/\n( *(at )?)/);
            s = o && o[1] || "";
          }
        return `
` + s + e;
      }
    }
    var N = !1, g;
    {
      var E = typeof WeakMap == "function" ? WeakMap : Map;
      g = new E();
    }
    function W(e, r) {
      if (!e || N)
        return "";
      {
        var a = g.get(e);
        if (a !== void 0)
          return a;
      }
      var o;
      N = !0;
      var v = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var k;
      k = B.current, B.current = null, Ne();
      try {
        if (r) {
          var x = function() {
            throw Error();
          };
          if (Object.defineProperty(x.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(x, []);
            } catch (M) {
              o = M;
            }
            Reflect.construct(e, [], x);
          } else {
            try {
              x.call();
            } catch (M) {
              o = M;
            }
            e.call(x.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (M) {
            o = M;
          }
          e();
        }
      } catch (M) {
        if (M && o && typeof M.stack == "string") {
          for (var f = M.stack.split(`
`), I = o.stack.split(`
`), R = f.length - 1, S = I.length - 1; R >= 1 && S >= 0 && f[R] !== I[S]; )
            S--;
          for (; R >= 1 && S >= 0; R--, S--)
            if (f[R] !== I[S]) {
              if (R !== 1 || S !== 1)
                do
                  if (R--, S--, S < 0 || f[R] !== I[S]) {
                    var U = `
` + f[R].replace(" at new ", " at ");
                    return e.displayName && U.includes("<anonymous>") && (U = U.replace("<anonymous>", e.displayName)), typeof e == "function" && g.set(e, U), U;
                  }
                while (R >= 1 && S >= 0);
              break;
            }
        }
      } finally {
        N = !1, B.current = k, ke(), Error.prepareStackTrace = v;
      }
      var Z = e ? e.displayName || e.name : "", K = Z ? u(Z) : "";
      return typeof e == "function" && g.set(e, K), K;
    }
    function Y(e, r, a) {
      return W(e, !1);
    }
    function X(e) {
      var r = e.prototype;
      return !!(r && r.isReactComponent);
    }
    function he(e, r, a) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return W(e, X(e));
      if (typeof e == "string")
        return u(e);
      switch (e) {
        case h:
          return u("Suspense");
        case p:
          return u("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case n:
            return Y(e.render);
          case b:
            return he(e.type, r, a);
          case c: {
            var o = e, v = o._payload, k = o._init;
            try {
              return he(k(v), r, a);
            } catch {
            }
          }
        }
      return "";
    }
    var se = Object.prototype.hasOwnProperty, Me = {}, Ae = w.ReactDebugCurrentFrame;
    function pe(e) {
      if (e) {
        var r = e._owner, a = he(e.type, e._source, r ? r.type : null);
        Ae.setExtraStackFrame(a);
      } else
        Ae.setExtraStackFrame(null);
    }
    function at(e, r, a, o, v) {
      {
        var k = Function.call.bind(se);
        for (var x in e)
          if (k(e, x)) {
            var f = void 0;
            try {
              if (typeof e[x] != "function") {
                var I = Error((o || "React class") + ": " + a + " type `" + x + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[x] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw I.name = "Invariant Violation", I;
              }
              f = e[x](r, x, o, a, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (R) {
              f = R;
            }
            f && !(f instanceof Error) && (pe(v), O("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", o || "React class", a, x, typeof f), pe(null)), f instanceof Error && !(f.message in Me) && (Me[f.message] = !0, pe(v), O("Failed %s type: %s", a, f.message), pe(null));
          }
      }
    }
    var st = Array.isArray;
    function Ce(e) {
      return st(e);
    }
    function nt(e) {
      {
        var r = typeof Symbol == "function" && Symbol.toStringTag, a = r && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return a;
      }
    }
    function ot(e) {
      try {
        return $e(e), !1;
      } catch {
        return !0;
      }
    }
    function $e(e) {
      return "" + e;
    }
    function Be(e) {
      if (ot(e))
        return O("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", nt(e)), $e(e);
    }
    var Le = w.ReactCurrentOwner, it = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, Ue, Ve;
    function lt(e) {
      if (se.call(e, "ref")) {
        var r = Object.getOwnPropertyDescriptor(e, "ref").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.ref !== void 0;
    }
    function ct(e) {
      if (se.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.key !== void 0;
    }
    function dt(e, r) {
      typeof e.ref == "string" && Le.current;
    }
    function ut(e, r) {
      {
        var a = function() {
          Ue || (Ue = !0, O("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        a.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: a,
          configurable: !0
        });
      }
    }
    function ft(e, r) {
      {
        var a = function() {
          Ve || (Ve = !0, O("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        a.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: a,
          configurable: !0
        });
      }
    }
    var mt = function(e, r, a, o, v, k, x) {
      var f = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: y,
        // Built-in properties that belong on the element
        type: e,
        key: r,
        ref: a,
        props: x,
        // Record the component responsible for creating this element.
        _owner: k
      };
      return f._store = {}, Object.defineProperty(f._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(f, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: o
      }), Object.defineProperty(f, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: v
      }), Object.freeze && (Object.freeze(f.props), Object.freeze(f)), f;
    };
    function xt(e, r, a, o, v) {
      {
        var k, x = {}, f = null, I = null;
        a !== void 0 && (Be(a), f = "" + a), ct(r) && (Be(r.key), f = "" + r.key), lt(r) && (I = r.ref, dt(r, v));
        for (k in r)
          se.call(r, k) && !it.hasOwnProperty(k) && (x[k] = r[k]);
        if (e && e.defaultProps) {
          var R = e.defaultProps;
          for (k in R)
            x[k] === void 0 && (x[k] = R[k]);
        }
        if (f || I) {
          var S = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          f && ut(x, S), I && ft(x, S);
        }
        return mt(e, f, I, v, o, Le.current, x);
      }
    }
    var _e = w.ReactCurrentOwner, We = w.ReactDebugCurrentFrame;
    function Q(e) {
      if (e) {
        var r = e._owner, a = he(e.type, e._source, r ? r.type : null);
        We.setExtraStackFrame(a);
      } else
        We.setExtraStackFrame(null);
    }
    var Ee;
    Ee = !1;
    function Re(e) {
      return typeof e == "object" && e !== null && e.$$typeof === y;
    }
    function Ye() {
      {
        if (_e.current) {
          var e = L(_e.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
    }
    function ht(e) {
      return "";
    }
    var ze = {};
    function pt(e) {
      {
        var r = Ye();
        if (!r) {
          var a = typeof e == "string" ? e : e.displayName || e.name;
          a && (r = `

Check the top-level render call using <` + a + ">.");
        }
        return r;
      }
    }
    function qe(e, r) {
      {
        if (!e._store || e._store.validated || e.key != null)
          return;
        e._store.validated = !0;
        var a = pt(r);
        if (ze[a])
          return;
        ze[a] = !0;
        var o = "";
        e && e._owner && e._owner !== _e.current && (o = " It was passed a child from " + L(e._owner.type) + "."), Q(e), O('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', a, o), Q(null);
      }
    }
    function Ke(e, r) {
      {
        if (typeof e != "object")
          return;
        if (Ce(e))
          for (var a = 0; a < e.length; a++) {
            var o = e[a];
            Re(o) && qe(o, r);
          }
        else if (Re(e))
          e._store && (e._store.validated = !0);
        else if (e) {
          var v = F(e);
          if (typeof v == "function" && v !== e.entries)
            for (var k = v.call(e), x; !(x = k.next()).done; )
              Re(x.value) && qe(x.value, r);
        }
      }
    }
    function gt(e) {
      {
        var r = e.type;
        if (r == null || typeof r == "string")
          return;
        var a;
        if (typeof r == "function")
          a = r.propTypes;
        else if (typeof r == "object" && (r.$$typeof === n || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        r.$$typeof === b))
          a = r.propTypes;
        else
          return;
        if (a) {
          var o = L(r);
          at(a, e.props, "prop", o, e);
        } else if (r.PropTypes !== void 0 && !Ee) {
          Ee = !0;
          var v = L(r);
          O("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", v || "Unknown");
        }
        typeof r.getDefaultProps == "function" && !r.getDefaultProps.isReactClassApproved && O("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function yt(e) {
      {
        for (var r = Object.keys(e.props), a = 0; a < r.length; a++) {
          var o = r[a];
          if (o !== "children" && o !== "key") {
            Q(e), O("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", o), Q(null);
            break;
          }
        }
        e.ref !== null && (Q(e), O("Invalid attribute `ref` supplied to `React.Fragment`."), Q(null));
      }
    }
    var Je = {};
    function He(e, r, a, o, v, k) {
      {
        var x = J(e);
        if (!x) {
          var f = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (f += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var I = ht();
          I ? f += I : f += Ye();
          var R;
          e === null ? R = "null" : Ce(e) ? R = "array" : e !== void 0 && e.$$typeof === y ? (R = "<" + (L(e.type) || "Unknown") + " />", f = " Did you accidentally export a JSX literal instead of a component?") : R = typeof e, O("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", R, f);
        }
        var S = xt(e, r, a, v, k);
        if (S == null)
          return S;
        if (x) {
          var U = r.children;
          if (U !== void 0)
            if (o)
              if (Ce(U)) {
                for (var Z = 0; Z < U.length; Z++)
                  Ke(U[Z], e);
                Object.freeze && Object.freeze(U);
              } else
                O("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              Ke(U, e);
        }
        if (se.call(r, "key")) {
          var K = L(e), M = Object.keys(r).filter(function(kt) {
            return kt !== "key";
          }), Se = M.length > 0 ? "{key: someKey, " + M.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Je[K + Se]) {
            var Nt = M.length > 0 ? "{" + M.join(": ..., ") + ": ...}" : "{}";
            O(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, Se, K, Nt, K), Je[K + Se] = !0;
          }
        }
        return e === d ? yt(S) : gt(S), S;
      }
    }
    function vt(e, r, a) {
      return He(e, r, a, !0);
    }
    function bt(e, r, a) {
      return He(e, r, a, !1);
    }
    var jt = bt, wt = vt;
    oe.Fragment = d, oe.jsx = jt, oe.jsxs = wt;
  }()), oe;
}
var Qe;
function Et() {
  return Qe || (Qe = 1, process.env.NODE_ENV === "production" ? ge.exports = Ct() : ge.exports = _t()), ge.exports;
}
var t = Et();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rt = (i) => i.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), rt = (...i) => i.filter((y, j, d) => !!y && y.trim() !== "" && d.indexOf(y) === j).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var St = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tt = tt(
  ({
    color: i = "currentColor",
    size: y = 24,
    strokeWidth: j = 2,
    absoluteStrokeWidth: d,
    className: m = "",
    children: C,
    iconNode: P,
    ...D
  }, n) => De(
    "svg",
    {
      ref: n,
      ...St,
      width: y,
      height: y,
      stroke: i,
      strokeWidth: d ? Number(j) * 24 / Number(y) : j,
      className: rt("lucide", m),
      ...D
    },
    [
      ...P.map(([h, p]) => De(h, p)),
      ...Array.isArray(C) ? C : [C]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $ = (i, y) => {
  const j = tt(
    ({ className: d, ...m }, C) => De(Tt, {
      ref: C,
      iconNode: y,
      className: rt(`lucide-${Rt(i)}`, d),
      ...m
    })
  );
  return j.displayName = `${i}`, j;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dt = $("Bot", [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const te = $("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fe = $("CircleCheckBig", [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ot = $("CircleHelp", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ye = $("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ie = $("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pt = $("Info", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ft = $("Lock", [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Te = $("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const It = $("Send", [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ze = $("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mt = $("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const At = $("Upload", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "17 8 12 3 7 8", key: "t8dd8p" }],
  ["line", { x1: "12", x2: "12", y1: "3", y2: "15", key: "widbto" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pe = $("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), $t = ({ message: i }) => {
  const y = (d) => {
    const m = d instanceof Date ? d : new Date(d);
    return isNaN(m.getTime()) ? "" : m.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: !0 });
  }, j = () => {
    if (!i.contextQuality) return null;
    const m = {
      excellent: {
        icon: Fe,
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
        label: "Complete Answer",
        description: "Based on highly relevant information"
      },
      good: {
        icon: Pt,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
        label: "Partial Answer",
        description: "Based on relevant information (may be incomplete)"
      },
      weak: {
        icon: Ot,
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        borderColor: "border-yellow-200",
        label: "Limited Information",
        description: "Based on weakly relevant information"
      },
      irrelevant: {
        icon: te,
        color: "text-orange-600",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200",
        label: "Context Issue",
        description: "Retrieved information seems irrelevant"
      },
      no_relevant_info: {
        icon: te,
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
        label: "No Information",
        description: "No relevant information found"
      }
    }[i.contextQuality], C = m.icon;
    return /* @__PURE__ */ t.jsxs("div", { className: `mt-3 p-3 ${m.bgColor} ${m.borderColor} border rounded-lg`, children: [
      /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-2 mb-1", children: [
        /* @__PURE__ */ t.jsx(C, { className: `h-4 w-4 ${m.color}` }),
        /* @__PURE__ */ t.jsx("span", { className: `text-sm font-medium ${m.color}`, children: m.label })
      ] }),
      /* @__PURE__ */ t.jsx("p", { className: "text-xs text-gray-600", children: m.description }),
      i.contextLength && /* @__PURE__ */ t.jsxs("p", { className: "text-xs text-gray-500 mt-1", children: [
        "Context length: ",
        i.contextLength.toLocaleString(),
        " characters"
      ] })
    ] });
  };
  return /* @__PURE__ */ t.jsx("div", { className: `chat-message ${i.isUser ? "user-message" : "bot-message"}`, children: /* @__PURE__ */ t.jsxs("div", { className: "flex items-start space-x-3", children: [
    /* @__PURE__ */ t.jsxs("div", { className: "flex-1", children: [
      /* @__PURE__ */ t.jsx("p", { className: "whitespace-pre-wrap", children: i.text }),
      j(),
      i.sources && i.sources.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "mt-3 p-3 bg-gray-50 rounded-lg", children: [
        /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-2 mb-2", children: [
          /* @__PURE__ */ t.jsx(Ie, { className: "h-4 w-4 text-gray-500" }),
          /* @__PURE__ */ t.jsx("span", { className: "text-sm font-medium text-gray-700", children: "Sources:" })
        ] }),
        /* @__PURE__ */ t.jsx("div", { className: "space-y-1", children: i.sources.map((d, m) => /* @__PURE__ */ t.jsxs("div", { className: "text-xs text-gray-600", children: [
          "• ",
          d.source,
          typeof d.chunk == "number" && !isNaN(d.chunk) ? ` (section ${d.chunk + 1})` : ""
        ] }, m)) })
      ] })
    ] }),
    /* @__PURE__ */ t.jsxs("div", { className: `flex items-center space-x-1 text-xs ${i.isUser ? "text-white/80" : "text-gray-500"}`, children: [
      /* @__PURE__ */ t.jsx(ye, { className: "h-3 w-3" }),
      /* @__PURE__ */ t.jsx("span", { children: y(i.timestamp) })
    ] })
  ] }) });
}, Bt = ({ onUpload: i }) => {
  const [y, j] = A(!1), [d, m] = A([]), C = Oe(null), P = (l) => {
    l.preventDefault(), j(!0);
  }, D = (l) => {
    l.preventDefault(), j(!1);
  }, n = (l) => {
    l.preventDefault(), j(!1);
    const T = [];
    for (let w = 0; w < l.dataTransfer.files.length; w++)
      T.push(l.dataTransfer.files[w]);
    const F = T.filter(
      (w) => w.type === "application/pdf" || w.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || w.type === "application/msword" || w.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || w.type === "application/vnd.ms-excel" || w.type.startsWith("image/")
    );
    m((w) => [...w, ...F]);
  }, h = (l) => {
    if (l.target.files) {
      const T = [];
      for (let F = 0; F < l.target.files.length; F++)
        T.push(l.target.files[F]);
      m((F) => [...F, ...T]);
    }
  }, p = (l) => {
    m((T) => T.filter((F, w) => w !== l));
  }, b = () => {
    d.length > 0 && (i(d), m([]), C.current && (C.current.value = ""));
  }, c = (l) => {
    if (l === 0) return "0 Bytes";
    const T = 1024, F = ["Bytes", "KB", "MB", "GB"], w = Math.floor(Math.log(l) / Math.log(T));
    return parseFloat((l / Math.pow(T, w)).toFixed(2)) + " " + F[w];
  }, _ = (l) => l.type === "application/pdf" ? "📄" : l.type.includes("word") ? "📝" : l.type.includes("excel") || l.type.includes("spreadsheet") ? "📊" : l.type.startsWith("image/") ? "🖼️" : "📎";
  return /* @__PURE__ */ t.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ t.jsxs(
      "div",
      {
        className: `file-upload-area ${y ? "border-primary-400 bg-primary-50" : ""}`,
        onDragOver: P,
        onDragLeave: D,
        onDrop: n,
        onClick: () => {
          var l;
          return (l = C.current) == null ? void 0 : l.click();
        },
        children: [
          /* @__PURE__ */ t.jsx(At, { className: "mx-auto h-8 w-8 text-gray-400 mb-2" }),
          /* @__PURE__ */ t.jsxs("p", { className: "text-sm text-gray-600", children: [
            "Drag and drop files here, or ",
            /* @__PURE__ */ t.jsx("span", { className: "text-primary-600 font-medium", children: "click to browse" })
          ] }),
          /* @__PURE__ */ t.jsx("p", { className: "text-xs text-gray-500 mt-1", children: "Supports PDF, Word, Excel, and Image files" })
        ]
      }
    ),
    /* @__PURE__ */ t.jsx(
      "input",
      {
        ref: C,
        type: "file",
        multiple: !0,
        accept: ".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.gif,.bmp,.tiff",
        onChange: h,
        className: "hidden"
      }
    ),
    d.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ t.jsx("h3", { className: "text-sm font-medium text-gray-900", children: "Selected Files:" }),
      /* @__PURE__ */ t.jsx("div", { className: "space-y-2 max-h-32 overflow-y-auto", children: d.map((l, T) => /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between p-2 bg-gray-50 rounded-lg", children: [
        /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ t.jsx("span", { className: "text-lg", children: _(l) }),
          /* @__PURE__ */ t.jsxs("div", { children: [
            /* @__PURE__ */ t.jsx("p", { className: "text-sm font-medium text-gray-900 truncate max-w-48", children: l.name }),
            /* @__PURE__ */ t.jsx("p", { className: "text-xs text-gray-500", children: c(l.size) })
          ] })
        ] }),
        /* @__PURE__ */ t.jsx(
          "button",
          {
            onClick: () => p(T),
            className: "p-1 text-gray-400 hover:text-red-500 transition-colors",
            children: /* @__PURE__ */ t.jsx(Pe, { className: "h-4 w-4" })
          }
        )
      ] }, T)) }),
      /* @__PURE__ */ t.jsxs(
        "button",
        {
          onClick: b,
          className: "w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors",
          children: [
            "Upload ",
            d.length,
            " file",
            d.length !== 1 ? "s" : ""
          ]
        }
      )
    ] })
  ] });
}, Lt = ({ files: i, onDelete: y, progress: j, failedFiles: d }) => {
  const m = (n) => {
    if (n === 0) return "0 Bytes";
    const h = 1024, p = ["Bytes", "KB", "MB", "GB"], b = Math.floor(Math.log(n) / Math.log(h));
    return parseFloat((n / Math.pow(h, b)).toFixed(2)) + " " + p[b];
  }, C = (n) => n.toLocaleDateString() + " " + n.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), P = (n) => n.type === "application/pdf" ? "📄" : n.type.includes("word") ? "📝" : n.type.includes("excel") || n.type.includes("spreadsheet") ? "📊" : n.type.startsWith("image/") ? "🖼️" : "📎", D = (n) => {
    const h = d.find((p) => p.file === n);
    return h ? { status: "failed", icon: te, color: "text-red-500", reason: h.reason } : j.done_files.includes(n) ? { status: "processed", icon: Fe, color: "text-green-500" } : j.current === n ? { status: "processing", icon: ye, color: "text-blue-500" } : j.pending_files.includes(n) ? { status: "pending", icon: ye, color: "text-gray-500" } : { status: "unknown", icon: te, color: "text-gray-400" };
  };
  return i.length === 0 ? /* @__PURE__ */ t.jsxs("div", { className: "text-center text-gray-500 py-8", children: [
    /* @__PURE__ */ t.jsx(Ie, { className: "mx-auto h-8 w-8 mb-2" }),
    /* @__PURE__ */ t.jsx("p", { className: "text-sm", children: "No files uploaded yet" })
  ] }) : /* @__PURE__ */ t.jsx("div", { className: "space-y-2", children: i.map((n) => {
    const h = D(n.name), p = h.icon;
    return /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors", children: [
      /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-3 flex-1 min-w-0", children: [
        /* @__PURE__ */ t.jsx("span", { className: "text-lg", children: P(n) }),
        /* @__PURE__ */ t.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ t.jsx("p", { className: "text-sm font-medium text-gray-900 truncate", children: n.name }),
            /* @__PURE__ */ t.jsx("span", { title: h.status === "failed" ? h.reason : h.status, children: /* @__PURE__ */ t.jsx(p, { className: `h-4 w-4 ${h.color}` }) })
          ] }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-4 text-xs text-gray-500", children: [
            /* @__PURE__ */ t.jsx("span", { children: m(n.size) }),
            /* @__PURE__ */ t.jsx("span", { children: "•" }),
            /* @__PURE__ */ t.jsx("span", { children: C(n.uploadedAt) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ t.jsx(
        "button",
        {
          onClick: () => y(n.name),
          className: "p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors",
          title: "Delete file",
          children: /* @__PURE__ */ t.jsx(Mt, { className: "h-4 w-4" })
        }
      )
    ] }, n.name);
  }) });
}, Ut = ({ progress: i, failedFiles: y }) => {
  const j = i.total > 0 ? Math.round(i.processed / i.total * 100) : 0;
  return i.total === 0 ? /* @__PURE__ */ t.jsx("div", { className: "text-center text-gray-500 py-4", children: /* @__PURE__ */ t.jsx("p", { className: "text-sm", children: "No documents to process" }) }) : /* @__PURE__ */ t.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ t.jsxs("div", { children: [
      /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ t.jsx("span", { className: "text-sm font-medium text-gray-900", children: "Processing Documents" }),
        /* @__PURE__ */ t.jsxs("span", { className: "text-sm text-gray-500", children: [
          j,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ t.jsx("div", { className: "progress-bar", children: /* @__PURE__ */ t.jsx(
        "div",
        {
          className: "progress-fill",
          style: { width: `${j}%` }
        }
      ) }),
      /* @__PURE__ */ t.jsxs("p", { className: "text-xs text-gray-600 mt-1", children: [
        i.processed,
        " of ",
        i.total,
        " processed",
        i.current && ` • Currently: ${i.current}`
      ] })
    ] }),
    y.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "bg-red-50 border border-red-200 rounded-lg p-3", children: [
      /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-2 mb-2", children: [
        /* @__PURE__ */ t.jsx(te, { className: "h-4 w-4 text-red-500" }),
        /* @__PURE__ */ t.jsx("span", { className: "text-sm font-medium text-red-900", children: "Failed Files" })
      ] }),
      /* @__PURE__ */ t.jsx("div", { className: "space-y-1", children: y.map((d, m) => /* @__PURE__ */ t.jsxs("div", { className: "text-xs text-red-700", children: [
        /* @__PURE__ */ t.jsxs("span", { className: "font-medium", children: [
          d.file,
          ":"
        ] }),
        " ",
        d.reason
      ] }, m)) })
    ] }),
    /* @__PURE__ */ t.jsxs("div", { className: "grid grid-cols-3 gap-2 text-xs", children: [
      /* @__PURE__ */ t.jsxs("div", { className: "text-center p-2 bg-green-50 rounded", children: [
        /* @__PURE__ */ t.jsx(Fe, { className: "h-4 w-4 text-green-500 mx-auto mb-1" }),
        /* @__PURE__ */ t.jsx("span", { className: "text-green-700 font-medium", children: i.done_files.length }),
        /* @__PURE__ */ t.jsx("p", { className: "text-green-600", children: "Completed" })
      ] }),
      /* @__PURE__ */ t.jsxs("div", { className: "text-center p-2 bg-blue-50 rounded", children: [
        /* @__PURE__ */ t.jsx(ye, { className: "h-4 w-4 text-blue-500 mx-auto mb-1" }),
        /* @__PURE__ */ t.jsx("span", { className: "text-blue-700 font-medium", children: i.pending_files.length }),
        /* @__PURE__ */ t.jsx("p", { className: "text-blue-600", children: "Pending" })
      ] }),
      /* @__PURE__ */ t.jsxs("div", { className: "text-center p-2 bg-red-50 rounded", children: [
        /* @__PURE__ */ t.jsx(te, { className: "h-4 w-4 text-red-500 mx-auto mb-1" }),
        /* @__PURE__ */ t.jsx("span", { className: "text-red-700 font-medium", children: y.length }),
        /* @__PURE__ */ t.jsx("p", { className: "text-red-600", children: "Failed" })
      ] })
    ] })
  ] });
}, Vt = ({ chats: i, currentChatId: y, onSelectChat: j, onNewChat: d, onRenameChat: m, onDeleteChat: C }) => {
  const [P, D] = A(null), [n, h] = A(""), p = (c) => {
    const _ = c instanceof Date ? c : new Date(c);
    return isNaN(_.getTime()) ? "" : _.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: !0 });
  }, b = (c) => {
    m(c, n.trim() || "Untitled Chat"), D(null);
  };
  return /* @__PURE__ */ t.jsxs("div", { className: "w-full bg-white border-r border-gray-200 flex flex-col h-full", children: [
    /* @__PURE__ */ t.jsxs("div", { className: "p-4 border-b border-gray-200 flex items-center justify-between", children: [
      /* @__PURE__ */ t.jsx("span", { className: "text-lg font-bold text-gray-900", children: "Chats" }),
      /* @__PURE__ */ t.jsx(
        "button",
        {
          className: "px-2 py-1 bg-primary-600 text-white rounded hover:bg-primary-700",
          onClick: d,
          title: "New Chat",
          children: "+"
        }
      )
    ] }),
    /* @__PURE__ */ t.jsx("div", { className: "flex-1 overflow-y-auto", children: i.length === 0 ? /* @__PURE__ */ t.jsx("div", { className: "text-center text-gray-400 mt-8", children: "No chats yet" }) : /* @__PURE__ */ t.jsx("ul", { children: i.map((c) => {
      const _ = c.messages && c.messages.length > 0 ? c.messages[c.messages.length - 1] : null;
      return /* @__PURE__ */ t.jsxs(
        "li",
        {
          className: `flex flex-col px-4 py-2 cursor-pointer hover:bg-gray-100 ${c.id === y ? "bg-primary-50" : ""}`,
          onClick: () => j(c.id),
          children: [
            /* @__PURE__ */ t.jsx("div", { className: "flex items-center", children: P === c.id ? /* @__PURE__ */ t.jsx(
              "input",
              {
                className: "flex-1 border rounded px-2 py-1 text-sm",
                value: n,
                autoFocus: !0,
                onChange: (l) => h(l.target.value),
                onBlur: () => b(c.id),
                onKeyDown: (l) => {
                  l.key === "Enter" && b(c.id);
                }
              }
            ) : /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
              /* @__PURE__ */ t.jsx("span", { className: "flex-1 truncate text-sm font-medium", title: c.name, children: c.name }),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  className: "ml-2 text-xs text-gray-400 hover:text-primary-600",
                  onClick: (l) => {
                    l.stopPropagation(), D(c.id), h(c.name);
                  },
                  title: "Rename",
                  children: "✏️"
                }
              ),
              /* @__PURE__ */ t.jsx(
                "button",
                {
                  className: "ml-1 text-xs text-gray-400 hover:text-red-500",
                  onClick: (l) => {
                    l.stopPropagation(), C(c.id);
                  },
                  title: "Delete",
                  children: "🗑️"
                }
              )
            ] }) }),
            /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between mt-1", children: [
              /* @__PURE__ */ t.jsx("span", { className: "text-xs text-gray-500 truncate max-w-[120px]", children: _ ? _.text.length > 30 ? _.text.slice(0, 30) + "..." : _.text : "No messages yet" }),
              /* @__PURE__ */ t.jsx("span", { className: "text-xs text-gray-400 ml-2", children: c.updatedAt ? p(c.updatedAt) : "" })
            ] })
          ]
        },
        c.id
      );
    }) }) })
  ] });
}, Yt = ({
  chatApiEndpoint: i,
  list_filesApiEndpoint: y,
  upload_filesApiEndpoint: j,
  delete_fileApiEndpoint: d,
  progressApiEndpoint: m,
  botName: C = "BotShield",
  botSubtitle: P = "Ask questions about your documents",
  emptyChatMessage: D = "Start a conversation by asking a question about your documents.",
  emptyChatTitle: n = "No messages yet"
}) => {
  const [h, p] = A([]), [b, c] = A(""), [_, l] = A(""), [T, F] = A(!1), [w, O] = A(!1), [ve, be] = A([]), [ie, je] = A({ total: 0, processed: 0, current: "", done_files: [], pending_files: [] }), [le, we] = A([]), re = Oe(null), [J, ce] = A(!0), [z, L] = A(!0), V = Oe(!1);
  function q() {
    try {
      const s = localStorage.getItem("botshield_chat_sessions");
      return s ? JSON.parse(s).map((N) => ({ ...N, createdAt: new Date(N.createdAt), updatedAt: new Date(N.updatedAt) })) : [];
    } catch (s) {
      return console.error("BotShield: Error loading chats:", s), [];
    }
  }
  function de(s) {
    try {
      localStorage.setItem("botshield_chat_sessions", JSON.stringify(s));
    } catch (u) {
      console.error("BotShield: Error saving chats:", u);
    }
  }
  ee(() => {
    if (V.current) return;
    V.current = !0;
    const s = q();
    if (s.length > 0) {
      p(s);
      const u = localStorage.getItem("botshield_current_chat_id");
      u && s.some((N) => N.id === u) ? c(u) : c(s[0].id);
    } else
      G();
  }, []), ee(() => {
    de(h);
  }, [h]), ee(() => {
    b && localStorage.setItem("botshield_current_chat_id", b);
  }, [b]), ee(() => {
    var s;
    (s = re.current) == null || s.scrollIntoView({ behavior: "smooth" });
  }, [h, w]), ee(() => {
    const s = async () => {
      try {
        const g = await (await fetch(m)).json();
        je(g), we(g.failed_files || []);
      } catch (N) {
        console.error("BotShield: Error polling progress:", N);
      }
    };
    s();
    const u = setInterval(s, 2e3);
    return () => clearInterval(u);
  }, [m]);
  const H = async () => {
    try {
      const s = await fetch(y);
      if (s.ok) {
        const u = await s.json();
        be(u.map((N) => ({
          ...N,
          uploadedAt: new Date(N.uploadedAt)
        })));
      }
    } catch (s) {
      console.error("BotShield: Error fetching uploaded files:", s);
    }
  };
  ee(() => {
    H();
  }, [y]);
  const G = () => {
    const s = {
      id: Date.now().toString(),
      name: "New Chat",
      messages: [],
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    p((u) => [s, ...u]), c(s.id);
  }, ue = (s) => {
    c(s);
  }, fe = (s, u) => {
    p((N) => N.map((g) => g.id === s ? { ...g, name: u, updatedAt: /* @__PURE__ */ new Date() } : g));
  }, me = (s) => {
    const u = h.filter((N) => N.id !== s);
    p(u), b === s && (u.length > 0 ? c(u[0].id) : G());
  }, ae = async () => {
    if (!_.trim() || T || !b) return;
    const s = {
      id: Date.now().toString(),
      text: _,
      isUser: !0,
      timestamp: /* @__PURE__ */ new Date()
    }, u = h.find((g) => g.id === b);
    let N = (u == null ? void 0 : u.name) || "New Chat";
    if (u && u.messages.length === 0) {
      const g = _.trim();
      if (g.length > 0) {
        const E = g.indexOf(".") !== -1 ? g.indexOf(".") : 30;
        N = g.slice(0, Math.min(E, 30)), N.length < g.length && (N += "...");
      }
    }
    p((g) => g.map((E) => E.id === b ? { ...E, name: N, messages: [...E.messages, s], updatedAt: /* @__PURE__ */ new Date() } : E)), l(""), F(!0), O(!0);
    try {
      const E = await (await fetch(i, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: _ })
      })).json();
      if (E.error)
        throw new Error(E.error);
      const W = {
        id: (Date.now() + 1).toString(),
        text: E.answer,
        isUser: !1,
        timestamp: /* @__PURE__ */ new Date(),
        sources: E.sources,
        contextQuality: E.context_quality,
        contextLength: E.context_length
      };
      p((Y) => Y.map((X) => X.id === b ? { ...X, messages: [...X.messages, W], updatedAt: /* @__PURE__ */ new Date() } : X));
    } catch (g) {
      console.error("BotShield: Error sending message:", g);
      const E = {
        id: (Date.now() + 1).toString(),
        text: (g == null ? void 0 : g.message) || "Sorry, I encountered an error. Please try again.",
        isUser: !1,
        timestamp: /* @__PURE__ */ new Date()
      };
      p((W) => W.map((Y) => Y.id === b ? { ...Y, messages: [...Y.messages, E], updatedAt: /* @__PURE__ */ new Date() } : Y));
    } finally {
      F(!1), O(!1);
    }
  }, xe = (s) => {
    s.key === "Enter" && !s.shiftKey && (s.preventDefault(), ae());
  }, Ne = async (s) => {
    for (const u of s) {
      const N = new FormData();
      N.append("file", u);
      try {
        const g = await fetch(j, {
          method: "POST",
          body: N
        }), E = await g.json();
        if (g.ok && !E.error)
          H();
        else {
          const W = E.error || E.warning || "File upload failed";
          console.error("BotShield: File upload failed", W), alert(`File upload failed: ${W}`);
        }
      } catch (g) {
        console.error("BotShield: Error uploading file:", g), alert("Error uploading file: " + g);
      }
    }
  }, ke = async (s) => {
    try {
      const u = await fetch(`${d}?file_name=${encodeURIComponent(s)}`, {
        method: "DELETE"
      });
      u.ok ? H() : console.error("BotShield: File deletion failed", await u.text());
    } catch (u) {
      console.error("BotShield: Error deleting file:", u);
    }
  }, B = h.find((s) => s.id === b);
  return /* @__PURE__ */ t.jsxs("div", { className: "flex h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-sans", children: [
    /* @__PURE__ */ t.jsxs("div", { className: `transition-all duration-300 ${J ? "w-80" : "w-0"} bg-white/80 backdrop-blur border-r border-gray-200 flex flex-col shadow-lg z-20`, children: [
      /* @__PURE__ */ t.jsxs("div", { className: `flex items-center justify-between p-4 border-b border-gray-200 ${J ? "" : "hidden"}`, children: [
        /* @__PURE__ */ t.jsx("h1", { className: "text-2xl font-bold text-gray-900", children: C }),
        /* @__PURE__ */ t.jsx("button", { onClick: () => ce(!1), className: "p-1 rounded hover:bg-gray-100", children: /* @__PURE__ */ t.jsx(Pe, { className: "h-5 w-5" }) })
      ] }),
      /* @__PURE__ */ t.jsx(
        "button",
        {
          className: `absolute top-4 left-0 z-30 bg-primary-600 text-white rounded-r-lg p-2 shadow-lg transition-all duration-300 ${J ? "hidden" : ""}`,
          onClick: () => ce(!0),
          children: /* @__PURE__ */ t.jsx(Te, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ t.jsxs("div", { className: `${J ? "" : "hidden"} flex-1 flex flex-col overflow-y-auto`, children: [
        /* @__PURE__ */ t.jsxs("div", { className: "p-6 border-b border-gray-200", children: [
          /* @__PURE__ */ t.jsx("h2", { className: "text-lg font-semibold text-gray-900 mb-4", children: "Upload Documents" }),
          /* @__PURE__ */ t.jsx(Bt, { onUpload: Ne }),
          /* @__PURE__ */ t.jsx("span", { className: "block text-xs text-gray-400 mt-2", title: "Your files are processed locally and never uploaded to a server.", children: "🔒 Files are private & local" })
        ] }),
        /* @__PURE__ */ t.jsx("div", { className: "p-6 border-b border-gray-200", children: /* @__PURE__ */ t.jsx(Ut, { progress: ie, failedFiles: le }) }),
        /* @__PURE__ */ t.jsxs("div", { className: "flex-1 p-6 overflow-y-auto", children: [
          /* @__PURE__ */ t.jsx("h2", { className: "text-lg font-semibold text-gray-900 mb-4", children: "Uploaded Files" }),
          /* @__PURE__ */ t.jsx(
            Lt,
            {
              files: ve,
              onDelete: ke,
              progress: ie,
              failedFiles: le
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t.jsxs("div", { className: "flex-1 flex flex-col relative bg-white/70 backdrop-blur rounded-xl shadow-xl m-4 overflow-hidden", children: [
      /* @__PURE__ */ t.jsxs("div", { className: "bg-gradient-to-r from-primary-100 to-blue-100 border-b border-gray-200 p-6 flex items-center justify-between shadow-sm relative", children: [
        /* @__PURE__ */ t.jsxs("div", { className: "flex items-center space-x-4", children: [
          /* @__PURE__ */ t.jsxs("div", { className: "bg-primary-600 rounded-full p-2 shadow-md flex items-center justify-center relative", children: [
            /* @__PURE__ */ t.jsx(Dt, { className: "h-8 w-8 text-white" }),
            /* @__PURE__ */ t.jsx("span", { title: "Private & Secure", children: /* @__PURE__ */ t.jsx(Ze, { className: "h-5 w-5 text-green-400 absolute -bottom-1 -right-1 bg-white rounded-full border border-white" }) })
          ] }),
          /* @__PURE__ */ t.jsxs("div", { children: [
            /* @__PURE__ */ t.jsxs("h2", { className: "text-xl font-semibold text-gray-900 flex items-center space-x-2", children: [
              /* @__PURE__ */ t.jsx("span", { children: (B == null ? void 0 : B.name) || "Chat" }),
              /* @__PURE__ */ t.jsxs("span", { className: "inline-flex items-center px-2 py-0.5 rounded bg-green-100 text-green-800 text-xs font-semibold ml-2", children: [
                /* @__PURE__ */ t.jsx(Ft, { className: "h-4 w-4 mr-1 text-green-500" }),
                " Private & Secure"
              ] })
            ] }),
            /* @__PURE__ */ t.jsx("p", { className: "text-sm text-gray-600", children: P })
          ] })
        ] }),
        /* @__PURE__ */ t.jsx(
          "button",
          {
            className: "md:hidden p-2 rounded hover:bg-gray-100",
            onClick: () => L((s) => !s),
            title: "Toggle chat sidebar",
            children: /* @__PURE__ */ t.jsx(Te, { className: "h-5 w-5" })
          }
        )
      ] }),
      /* @__PURE__ */ t.jsxs("div", { className: "bg-green-50 border-b border-green-200 text-green-800 text-xs flex items-center px-6 py-2 space-x-2", children: [
        /* @__PURE__ */ t.jsx(Ze, { className: "h-4 w-4 text-green-500" }),
        /* @__PURE__ */ t.jsxs("span", { children: [
          "Your chats and files are processed ",
          /* @__PURE__ */ t.jsx("b", { children: "locally" }),
          ". Nothing leaves your device."
        ] })
      ] }),
      /* @__PURE__ */ t.jsxs("div", { className: "flex-1 overflow-y-auto p-8 space-y-4 bg-gradient-to-br from-white to-blue-50", children: [
        (B == null ? void 0 : B.messages.length) === 0 ? /* @__PURE__ */ t.jsxs("div", { className: "text-center text-gray-400 mt-20", children: [
          /* @__PURE__ */ t.jsx(Ie, { className: "mx-auto h-12 w-12 mb-4" }),
          /* @__PURE__ */ t.jsx("h3", { className: "text-lg font-medium", children: n }),
          /* @__PURE__ */ t.jsx("p", { className: "text-sm", children: D })
        ] }) : B == null ? void 0 : B.messages.map((s) => /* @__PURE__ */ t.jsx($t, { message: s }, s.id)),
        w && /* @__PURE__ */ t.jsx("div", { className: "chat-message bot-message animate-pulse", children: /* @__PURE__ */ t.jsx("div", { className: "flex items-start space-x-3", children: /* @__PURE__ */ t.jsx("div", { className: "flex-1", children: /* @__PURE__ */ t.jsxs("div", { className: "typing-indicator", children: [
          /* @__PURE__ */ t.jsx("span", { children: "AI is typing" }),
          /* @__PURE__ */ t.jsx("div", { className: "typing-dot" }),
          /* @__PURE__ */ t.jsx("div", { className: "typing-dot", style: { animationDelay: "0.2s" } }),
          /* @__PURE__ */ t.jsx("div", { className: "typing-dot", style: { animationDelay: "0.4s" } })
        ] }) }) }) }),
        /* @__PURE__ */ t.jsx("div", { ref: re })
      ] }),
      /* @__PURE__ */ t.jsxs("div", { className: "bg-white/90 border-t border-gray-200 p-6 flex items-center space-x-4 shadow-inner", children: [
        /* @__PURE__ */ t.jsx(
          "textarea",
          {
            value: _,
            onChange: (s) => l(s.target.value),
            onKeyPress: xe,
            placeholder: "Ask a question about your documents...",
            className: "flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none min-h-[48px] max-h-40 transition-all duration-200 shadow-sm",
            rows: 1,
            disabled: T,
            title: "Your chat is private and never leaves your device."
          }
        ),
        /* @__PURE__ */ t.jsx(
          "button",
          {
            onClick: ae,
            disabled: !_.trim() || T,
            className: "px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md",
            children: /* @__PURE__ */ t.jsx(It, { className: "h-5 w-5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t.jsxs("div", { className: `transition-all duration-300 ${z ? "w-72" : "w-0"} bg-white/80 backdrop-blur border-l border-gray-200 flex flex-col shadow-lg z-20`, children: [
      /* @__PURE__ */ t.jsxs("div", { className: `flex items-center justify-between p-4 border-b border-gray-200 ${z ? "" : "hidden"}`, children: [
        /* @__PURE__ */ t.jsx("span", { className: "text-lg font-bold text-gray-900", children: "Chats" }),
        /* @__PURE__ */ t.jsx("button", { onClick: () => L(!1), className: "p-1 rounded hover:bg-gray-100", children: /* @__PURE__ */ t.jsx(Pe, { className: "h-5 w-5" }) })
      ] }),
      /* @__PURE__ */ t.jsx(
        "button",
        {
          className: `absolute top-4 right-0 z-30 bg-primary-600 text-white rounded-l-lg p-2 shadow-lg transition-all duration-300 ${z ? "hidden" : ""}`,
          onClick: () => L(!0),
          children: /* @__PURE__ */ t.jsx(Te, { className: "h-5 w-5" })
        }
      ),
      /* @__PURE__ */ t.jsx("div", { className: `${z ? "" : "hidden"} flex-1 overflow-y-auto`, children: /* @__PURE__ */ t.jsx(
        Vt,
        {
          chats: h,
          currentChatId: b,
          onSelectChat: ue,
          onNewChat: G,
          onRenameChat: fe,
          onDeleteChat: me
        }
      ) })
    ] })
  ] });
};
export {
  Yt as BotShieldChatbot
};
