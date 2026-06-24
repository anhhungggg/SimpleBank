package com.oatfleik.simplebank.data.repository;

import com.oatfleik.simplebank.data.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
}
