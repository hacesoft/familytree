# Person photos

Open **Edit person → Photos of this person**. A new person must be saved before uploading a photo.

1. Choose a JPG, PNG or WebP original photo; the original is preserved unchanged.
2. Drag the image within the square portrait crop, zoom or rotate by 90° increments. The cropped portrait is saved separately as a JPEG.
3. Select **Use as main portrait** and **Save photo**. The portrait appears on the person card, in the detail dialog and in the family tree.
4. Keep multiple photos for one person. Each gallery item can be made primary, re-cropped from its original, opened at original resolution or removed.

New originals and portraits are stored in private **Nextcloud AppData** owned by FamilyTree, not in the user Files of a shared tree owner.  Existing photos in the owner Files remain readable and are copied into AppData on re-cropping without overwriting the original. Image APIs still enforce tree read/edit permissions, including shares; no public URL is required. Legacy external photo URLs remain supported but remote files are never downloaded for backup.

Photos are linked to the relevant person and family tree. Do not manually move files in app-managed storage; use FamilyTree controls.

**Complete native ZIP v2 backup** includes all originals and crops, with SHA-256 checks and safe remapping of tree/person IDs during restoration into **new** trees. It is good practice to regularly verify that a backup can be opened and restored. GEDCOM 7 `.ged` cannot embed the images; GEDZIP export is unchanged. For portable photos use the complete native ZIP v2 backup. Limits: 12 MiB per original upload, 4 MiB per cropped preview, 48 MiB per archived file and 256 MiB total archived files.
