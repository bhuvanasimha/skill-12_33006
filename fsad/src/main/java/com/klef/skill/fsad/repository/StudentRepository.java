package com.klef.skill.fsad.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.klef.skill.fsad.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

}