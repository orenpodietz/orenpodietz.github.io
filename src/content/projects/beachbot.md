---
title: BeachBot
order: 6
discipline: Robotics
summary: I designed BeachBot’s scoop linkage, worked on the arm controls, and took a turn managing the team.
date: 10th grade
cover:
  src: ../../assets/projects/beachbot.jpg
  alt: CAD model of a bin and scoop assembly
  caption: Our bin and scoop design in CAD.
gallery:
  - src: ../../assets/projects/beachbot-concept.jpg
    alt: Pencil drawing of a wheeled body and scoop
    caption: An early sketch of BeachBot.
  - src: ../../assets/projects/beachbot-body.jpg
    alt: Students fitting the sides of the prototype body
    caption: Fitting the prototype body together.
  - src: ../../assets/projects/beach-scoop.jpg
    alt: Mesh panel attached to a black frame
    caption: A mesh panel from the collection mechanism.
  - src: ../../assets/projects/beach-wiring.jpg
    alt: Wired controller and components on a wooden bench
    caption: Wiring the prototype.
  - src: ../../assets/projects/beach-camera.jpg
    alt: Vision sensor wired to a controller
    caption: Our camera setup.
  - src: ../../assets/projects/beach-linkage.jpg
    alt: Hand-drawn positions of a moving linkage
    caption: Sketching how the mechanism would move.
models:
  - name: Collection arm
    file: media/beachbot-arm.stl
    views: media/beachbot-arm-views.webp
    note: I modeled the arm that transfers motion from the servo to the scoop.
  - name: Servo connector
    file: media/beachbot-connector.stl
    views: media/beachbot-connector-views.webp
    note: This trial part connects the arm to the rotating horn of a servo.
documents:
  - title: Flowchart and block diagram (PDF)
    href: media/beachbot-design.pdf
---

We designed BeachBot to spot litter with a camera and tip it into a bin with a motorized scoop. We used ping-pong balls as stand-ins for litter while testing the camera.

## From cardboard to a moving arm

I started with a cardboard cutout and worked with teammates in Fusion 360 to model the arm mechanism. We printed the arms and fitted them to two servos. I worked on the code that moved the arms while teammates handled the camera, wheels, and integration.

## Coordinating the build

We rotated the manager role. During my turn, I tracked our progress and documented changes as we fitted the scoop to the rest of the robot. You can rotate the arm and its servo connector below to see how the parts fit together.
