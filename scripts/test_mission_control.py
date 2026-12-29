#!/usr/bin/env python3
import unittest
import xml.etree.ElementTree as ET
from update_mission_control import OWNER, summarize, render

class SignalTests(unittest.TestCase):
    def test_public_original_owned_only(self):
        base = {"owner": {"login": OWNER}, "private": False, "fork": False,
                "language": "TypeScript", "stargazers_count": 3, "forks_count": 2}
        rows = [dict(base, id=1, name="example"), dict(base, id=1, name="duplicate"),
                dict(base, id=2, name="private", private=True),
                dict(base, id=3, name="fork", fork=True),
                dict(base, id=4, name=OWNER),
                dict(base, id=5, name="outsider", owner={"login":"other"})]
        self.assertEqual(summarize(rows), {"repos": 1, "stars": 3, "forks": 2, "languages": [("TypeScript", 1)]})
    def test_xml_escaping_and_initial_state(self):
        ET.fromstring(render())
        ET.fromstring(render({"repos": 1, "stars": 2, "forks": 0, "languages": [("A&B", 1)]}))
        self.assertIn("First refresh pending", render())
    def test_empty_data(self):
        self.assertEqual(summarize([])["repos"], 0)
        ET.fromstring(render(summarize([])))

if __name__ == "__main__":
    unittest.main()
