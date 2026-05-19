package notes_app.notesbackend.repository;

import notes_app.notesbackend.model.Note;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NoteRepository extends JpaRepository<Note, Long> {
    // yahan kuch bhi likhne ki zarurat nahi
}

