---
title: BeachBot
order: 6
discipline: Robotics
summary: I designed the mechanism that connects BeachBot’s scoop to two servos and worked on the code that moves the arms.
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

My team designed BeachBot around two tasks. A camera would spot litter, then a pair of motorized arms would tip a scoop into a collection bin. We used ping-pong balls as stand-ins for litter while testing the camera.

I started with a cardboard cutout and worked with teammates in Fusion 360 to model the arm mechanism. We printed the arms and fitted them to two servos. I worked on the arm-control code while teammates handled the camera, wheels, and integration.

## Coordinating the build

We rotated the team manager role. When I took the lead, I tracked our progress and kept a record of design changes as we fitted the arm mechanism to the rest of the robot.
