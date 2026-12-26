const REACT_PORTAL_TYPE = Symbol.for('react.portal');

const portalKey = (key) => {
  if (key === undefined || key === null) {
    return null;
  }
  return String(key);
};

export const createPortal = (children, containerInfo, key) => ({
  $$typeof: REACT_PORTAL_TYPE,
  key: portalKey(key),
  children,
  containerInfo,
  implementation: null,
});
