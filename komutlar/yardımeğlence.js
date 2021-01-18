const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('» Ufo BOT Komut Sistemleri')
.setTimestamp()
.addField('» .renkara', 'Yazığınız rengin kodunun linkini ve fotoğrafını verir')
.addField('» .ilginçbilgi', 'İlginç Bir Bilgi Verir')
.addField('» .şanslısayım','Şanslı Sayınızı Tahmin Eder')
.addField('» .ağla', 'Botu Ağlatırsınız')
.addField('» .sorusor', 'Bot Sorduğunuz Soruya Cevap Verir')
.addField('» .ağla', 'Botu Ağlatırsınız')
.addField('» .avatar','Etiketlediğiniz Kişinin Profil Fotoğrafını Gösterir')
.setFooter('© 2021 Ufo Bot', client.user.avatarURL())
.setTimestamp()
.setThumbnail(client.user.avatarURL())
message.channel.send(embed)
};

exports.conf = {
  enabled: true,
  guildOnly: false, 
  aliases: [], 
  permLevel: 0 
};

exports.help = {
  name: 'eğlence-yardım',
  description: 'Tüm komutları gösterir.',
  usage: 'eğlence-yardım'
};