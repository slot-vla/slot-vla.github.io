# LIBERO+ and SlotVLA  
An Object–Relation-Centric Framework for Multitask Robotic Manipulation.

This website serves as the official project page for the ICRA 2026 paper "SlotVLA: Towards Modeling of Object-Relation Representations in Robotic Manipulation".

## Local preview

This is a buildless static site. Run `python -m http.server 8000` from this directory and open `http://localhost:8000`.

## Media sources

- Figures in `static/images/paper/` are web exports of `Fig-slot-decomp.pdf` and `Fig-slotvla-demo.pdf` from the supplied ICRA paper source (`ICRA26___SlotVLA_2026.zip`).
- `static/media/slotvla-presentation.mp4` is a web-optimized H.264 export of the supplied `ICRA26_5543.mp4`. The original is unchanged.
- The three real examples come from the [thanyu/Dataset](https://huggingface.co/datasets/thanyu/Dataset/tree/main) successful demonstrations. Each local H.264 video joins its matching `camera_base.mp4` (left) and `camera_wrist.mp4` (right), aligned from the first frame with the source playback speed preserved:
  - Task 1: `task1/success/20250711-13h_52m_58s`
  - Task 2: `task2/success/20250715-15h_15m_32s`
  - Task 3: `task3/success/20250716-15h_22m_25s`
- These real examples are dataset demonstrations. Model comparisons are shown separately in the research overview video. Hardware details come from that video.

The page retains its original academic project-page styling. Videos use native controls and load on demand; overview chapter buttons jump to the corresponding timestamp.
