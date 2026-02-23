<?php

namespace Moodle\Course;

use PHPUnit\Framework\TestCase;

final class CourseTest extends TestCase
{
    public function testObjectCanBeConstructedForValidConstructorArguments()
    {
        $course = new Course(0, 'Training');

        $this->assertInstanceOf('Moodle\\Course\\Course', $course);

        return $course;
    }
}
