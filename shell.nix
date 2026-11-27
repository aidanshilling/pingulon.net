{ pkgs ? import <nixpkgs> { } }:

pkgs.mkShell {
  # Node 22 matches the node:22-alpine image in the Dockerfile; npm ships with it.
  packages = [ pkgs.nodejs_22 ];
}
