# DLE-Moodle
Moodle is an acronym for Modular Object-Oriented Dynamic Learning Environment, and is a Learning management System (LMS).  This repo includes instructions to spin up locally via docker-compose, and also includes manifest files to deploy via Kubernetes which will require some work including an SSO system and an Istio proxy.

This repo is designed to allow for the testing of the full Moodle insatnce as displayed in the partyBus pipeline (minus any paid plugins), and ccan easily be reconfigured to test IronBank's base Moodle instance

## Edwisder
at the time of the initial push, the DLE instance of Moodle relies on a series of Edwiser plugins.  This code has been omitted from this repo as these plugins require a paid license.
