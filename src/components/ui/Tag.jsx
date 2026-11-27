const Tag = ({ children, className = "" }) => (
  <span className={`tag ${className}`}>{children}</span>
);

export default Tag;
