import React from 'react'
import { motion } from 'framer-motion'
import { FaTrophy } from 'react-icons/fa'
import dipexCertificate from '../../images/Dipex.jpg'

const Achievements = () => {
    const achievements = [
        {
            title: "MentHER Women Mentorship Program",
            organization: "AWS India Tech Alliance",
            description: "Certificate of Achievement in collaboration with AWS India Tech Alliance, recognizing participation and excellence in the mentorship initiative.",
            year: "2025"
        },
        {
            title: "Apna College Sigma 4.0",
            organization: "Apna College",
            description: "Certificate of Completion for successfully completing the full-stack development program.",
            year: "2025"
        }
    ];

    return (
        <section id="achievements" className="py-24 px-6 md:px-20 bg-slate-50/50">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 flex items-center gap-4 text-black">
                    <span className="text-black/40">03.</span> Achievements
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {achievements.map((ach, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
                        >
                            <h3 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                                <FaTrophy className="text-accent" />
                                {ach.title}
                            </h3>
                            <p className="text-sm font-mono text-slate-400 mb-4 uppercase tracking-wider">
                                {ach.organization} • {ach.year}
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                {ach.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Achievements
