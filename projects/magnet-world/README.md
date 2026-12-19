# Magnet World

Build on a magnetic grid. Pick a tile, move it into place, then rotate or recolor it. Try turning this rocket into a lighthouse.

Open [index.html](index.html) in a modern browser after downloading the project. It runs offline with no installation.

## Try it

1. Select **Clear board**, then add a square and a triangle.
2. Drag them to adjacent cells. Selecting a tile and tapping an empty cell also moves it.
3. Select the triangle, rotate it, and change its color. Use **Undo** and **Redo** to revisit changes.
4. **Export SVG** saves the construction without the editing grid or selection marks.

## Controls and model

Focus the board with Tab. Press N to select another tile, arrow keys to move, R to rotate, and Delete to remove. Tiles snap to one of 80 cells. Dropping onto another tile cancels the move. This is a 2D layout toy with grid snapping. It does not simulate magnetic fields or material strength.

The original shapes are drawn directly with SVG. There are no pictures, accounts, external assets or data uploads. Up to 80 undo steps stay in memory until reload. An exported SVG is a picture and cannot be reimported into the editor.

## Quick check

Load the rocket, move its nose left with the keyboard and undo. Confirm it returns to column 5, row 1. Save an SVG and verify that it contains the eleven initial tiles.

[Portfolio](../../README.md)
