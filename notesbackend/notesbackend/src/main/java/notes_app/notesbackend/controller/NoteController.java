package notes_app.notesbackend.controller;


import notes_app.notesbackend.model.Note;
import notes_app.notesbackend.repository.NoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*")
public class NoteController {
    @Autowired
    private NoteRepository repo;

    @GetMapping
    public List<Note> getAllNotes() {
        return repo.findAll();
    }
    @PostMapping
    public Note addNote(@RequestBody Note note) {
        note.setCreatedAt(LocalDateTime.now());
        return repo.save(note);
    }
    @DeleteMapping("/{id}")
    public void deleteNote(@PathVariable Long id) {
        repo.deleteById(id);
    }


}

