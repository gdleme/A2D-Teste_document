FROM docker.flipt.io/flipt/flipt:v1.36.0

USER flipt

HEALTHCHECK --interval=30s --timeout=3s \
  CMD curl -f http://localhost:8080/ || exit 1
